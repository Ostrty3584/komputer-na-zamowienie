const fs = require("node:fs/promises");
const http = require("node:http");
const path = require("node:path");
const {
  addClientRequest,
  closeDatabase,
  createSession,
  deleteSession,
  findSession,
  findLearnedAssistantAnswer,
  findUserById,
  getAdminCounts,
  initializeDatabase,
  listAdminRequests,
  listAssistantLearning,
  listAdminUsers,
  listClientRequests,
  markEmailVerified,
  normalizeEmail,
  setAssistantLearningStatus,
  setRequestStatus,
  saveLearnedAssistantAnswer
} = require("./database");
const {
  SupabaseAuthError,
  resendSignupCode,
  signInWithPassword,
  signUpWithEmail,
  validateSupabaseConfiguration,
  verifySignupCode
} = require("./supabase-auth");
const { hashSessionToken, newSessionToken } = require("./security");
const { logEvent } = require("./logging");
const { assistantReply } = require("./assistant");
const { assistantKnowledge } = require("./assistant-knowledge");

const root = path.resolve(__dirname, "..", "dist");
const host = process.env.HOST || "127.0.0.1";
const port = Number(process.env.PORT || 3000);
const sessionCookie = "pc_session";
const sessionDurationMs = 7 * 24 * 60 * 60 * 1000;
const maxJsonBytes = 2 * 1024 * 1024;
const statuses = new Set(["new", "reviewing", "quoted", "in_progress", "completed", "cancelled"]);
const paymentMethods = new Set(["bank_transfer", "blik", "card", "cash_on_delivery"]);
const shippingMethods = new Set(["courier", "parcel_locker", "personal_pickup"]);
const issueTypes = new Set(["return", "complaint", "repair"]);
const requestActions = new Set(["refund", "exchange", "repair", "return"]);
const publicFiles = new Set([
  "index.html",
  "gotowe-komputery.html",
  "konfigurator.html",
  "logowanie.html",
  "panel-klienta.html",
  "panel-admina.html",
  "legal.html",
  "robots.txt",
  "sitemap.xml",
  "404.html"
]);
const publicDirectories = new Set(["assets", "css"]);
const rateLimits = new Map();
const defaultOrigins = new Set([`http://localhost:${port}`, `http://127.0.0.1:${port}`]);
if (process.env.APP_ORIGIN) defaultOrigins.add(new URL(process.env.APP_ORIGIN).origin);
defaultOrigins.add("http://localhost:5173");
defaultOrigins.add("http://127.0.0.1:5173");
defaultOrigins.add(`http://localhost:${port}`);
defaultOrigins.add(`http://127.0.0.1:${port}`);

class HttpError extends Error {
  constructor(status, message, code) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

async function sendNotification(payload) {
  const webhookUrl = process.env.NOTIFY_WEBHOOK_URL;
  if (!webhookUrl) return;
  try {
    await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
  } catch (error) {
    console.error("Nie udało się wysłać powiadomienia:", error.message);
  }
}

function securityHeaders(response) {
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.setHeader("X-Frame-Options", "DENY");
  response.setHeader("Cross-Origin-Opener-Policy", "same-origin");
  response.setHeader("Cross-Origin-Resource-Policy", "same-origin");
  response.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  response.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  if (process.env.APP_ORIGIN?.startsWith("https://") || process.env.NODE_ENV === "production") {
    response.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  }
  response.setHeader(
    "Content-Security-Policy",
    "default-src 'self'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://images.unsplash.com; connect-src 'self' blob:; object-src 'none'"
  );
}

function sendJson(response, status, data, extraHeaders = {}) {
  const body = Buffer.from(JSON.stringify(data));
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": body.length,
    "Cache-Control": "no-store",
    ...extraHeaders
  });
  response.end(body);
}

function requireJson(request) {
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers["content-type"] || "")) {
    throw new HttpError(415, "Wymagany jest format JSON.");
  }
}

function readJson(request) {
  requireJson(request);
  const declaredLength = Number(request.headers["content-length"] || 0);
  if (declaredLength > maxJsonBytes) throw new HttpError(413, "Wysłane dane są zbyt duże.");

  return new Promise((resolve, reject) => {
    let size = 0;
    let settled = false;
    const chunks = [];

    request.on("data", (chunk) => {
      size += chunk.length;
      if (size > maxJsonBytes) {
        settled = true;
        reject(new HttpError(413, "Wysłane dane są zbyt duże."));
        return;
      }
      if (!settled) chunks.push(chunk);
    });

    request.on("end", () => {
      if (settled) return;
      try {
        const value = JSON.parse(Buffer.concat(chunks).toString("utf8"));
        if (!value || Array.isArray(value) || typeof value !== "object") {
          throw new HttpError(400, "Nieprawidłowe dane żądania.");
        }
        resolve(value);
      } catch (error) {
        reject(error instanceof HttpError ? error : new HttpError(400, "Nieprawidłowy JSON."));
      }
    });

    request.on("error", (error) => {
      if (!settled) reject(error);
    });
  });
}

function assertSameOrigin(request) {
  const origin = request.headers.origin;
  if (!origin || !defaultOrigins.has(origin)) {
    throw new HttpError(403, "Żądanie spoza dozwolonej strony.");
  }
}

function applyRateLimit(request, action, limit = 10) {
  const key = `${action}:${request.socket.remoteAddress || "unknown"}`;
  const now = Date.now();
  const current = rateLimits.get(key);
  if (!current || current.resetAt <= now) {
    rateLimits.set(key, { count: 1, resetAt: now + 15 * 60 * 1000 });
    return;
  }
  if (current.count >= limit) throw new HttpError(429, "Za dużo prób. Spróbuj ponownie za 15 minut.", "rate_limited");
  current.count += 1;
}

function clearRateLimit(request, action) {
  rateLimits.delete(`${action}:${request.socket.remoteAddress || "unknown"}`);
}

function getCookie(request, name) {
  const cookies = request.headers.cookie || "";
  for (const item of cookies.split(";")) {
    const separator = item.indexOf("=");
    if (separator < 0) continue;
    if (item.slice(0, separator).trim() === name) return item.slice(separator + 1).trim();
  }
  return "";
}

function cookieHeader(value, maxAge) {
  const parts = [`${sessionCookie}=${value}`, "Path=/", "HttpOnly", "SameSite=Lax", `Max-Age=${maxAge}`];
  if (process.env.NODE_ENV === "production") parts.push("Secure");
  return parts.join("; ");
}

async function requestSession(request) {
  const token = getCookie(request, sessionCookie);
  if (!/^[A-Za-z0-9_-]{43}$/.test(token)) return null;
  const session = await findSession(hashSessionToken(token));
  return session ? { ...session, tokenHash: session.token_hash } : null;
}

function safeUser(user) {
  return { id: user.id, name: user.name, email: user.email, role: user.role };
}

function requireRole(session, role) {
  if (!session) throw new HttpError(401, "Zaloguj się, aby kontynuować.");
  if (session.role !== role) throw new HttpError(403, "Nie masz uprawnień do tej funkcji.");
}

function requiredText(value, label, minLength, maxLength) {
  if (typeof value !== "string") throw new HttpError(400, `Pole „${label}” jest wymagane.`);
  const text = value.trim();
  if (text.length < minLength || text.length > maxLength) {
    throw new HttpError(400, `Pole „${label}” musi mieć od ${minLength} do ${maxLength} znaków.`);
  }
  return text;
}

function validateEmail(value) {
  if (typeof value !== "string") throw new HttpError(400, "Podaj prawidłowy adres e-mail.");
  const email = normalizeEmail(value);
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new HttpError(400, "Podaj prawidłowy adres e-mail.");
  }
  return email;
}

function validatePassword(value) {
  if (typeof value !== "string" || value.length < 12 || Buffer.byteLength(value, "utf8") > 256) {
    throw new HttpError(400, "Hasło musi mieć co najmniej 12 znaków i nie może przekraczać 256 bajtów.");
  }
  return value;
}

function mapAuthError(error, action) {
  if (!(error instanceof SupabaseAuthError)) throw error;

  const providerCode = String(error.code || "").toLowerCase();
  const providerMessage = error.message.toLowerCase();
  if (error.status === 429) {
    return new HttpError(429, "Za dużo prób. Spróbuj ponownie później.", "rate_limited");
  }
  if (
    action === "login"
    && (providerCode === "email_not_confirmed" || providerMessage.includes("email not confirmed"))
  ) {
    return new HttpError(403, "Potwierdź adres e-mail kodem wysłanym na skrzynkę.", "email_not_confirmed");
  }
  if (action === "login" && (error.status === 400 || error.status === 401)) {
    return new HttpError(401, "Nieprawidłowy adres e-mail lub hasło.");
  }
  if (action === "verify" && error.status >= 400 && error.status < 500) {
    return new HttpError(400, "Kod jest nieprawidłowy lub wygasł. Poproś o wysłanie nowego.", "invalid_otp");
  }
  if (action === "resend" && error.status >= 400 && error.status < 500) {
    return new HttpError(400, "Nie udało się wysłać kodu. Sprawdź adres e-mail i konfigurację poczty.");
  }
  if (
    action === "register"
    && (providerCode.includes("already") || providerMessage.includes("already registered") || providerMessage.includes("already been registered"))
  ) {
    return new HttpError(409, "Konto z tym adresem e-mail już istnieje.");
  }
  if (action === "register" && error.status >= 400 && error.status < 500) {
    return new HttpError(400, "Nie udało się utworzyć konta. Sprawdź dane i wymagania hasła.");
  }
  return error;
}

async function createLoginSession(request, response, user) {
  const oldSession = await requestSession(request);
  if (oldSession) await deleteSession(oldSession.tokenHash);

  const token = newSessionToken();
  const tokenHash = hashSessionToken(token);
  const expiresAt = Date.now() + sessionDurationMs;
  await createSession(tokenHash, user.id, expiresAt);
  response.setHeader("Set-Cookie", cookieHeader(token, sessionDurationMs / 1000));
  return { user: safeUser(user) };
}

async function handleApi(request, response, url) {
  const method = request.method;
  const pathname = url.pathname;

  if (method === "GET" && pathname === "/api/health") {
    sendJson(response, 200, {
      status: "ok",
      service: "skladane-z-glowa",
      timestamp: new Date().toISOString()
    });
    return;
  }

  if (method === "POST" && (pathname === "/api/assistant/chat" || pathname === "/api/assistant/chat/")) {
    assertSameOrigin(request);
    applyRateLimit(request, "assistant-chat", 30);
    const body = await readJson(request);
    const message = typeof body.message === "string" ? body.message.trim() : "";
    if (!message || message.length > 800) {
      throw new HttpError(400, "Wiadomość musi mieć od 1 do 800 znaków.");
    }
    const learnedAnswer = await findLearnedAssistantAnswer(message);
    if (learnedAnswer) {
      sendJson(response, 200, {
        message: learnedAnswer,
        action: null,
        extracted: { budget: null, purpose: null, resolution: null, game: "mixed", dualGpu: false },
        learned: true
      });
      return;
    }
    sendJson(response, 200, assistantReply(message, body.context || {}));
    return;
  }

  if (method === "POST" && (pathname === "/api/assistant/feedback" || pathname === "/api/assistant/feedback/")) {
    assertSameOrigin(request);
    applyRateLimit(request, "assistant-feedback", 20);
    const body = await readJson(request);
    const question = typeof body.question === "string" ? body.question.trim() : "";
    const answer = typeof body.answer === "string" ? body.answer.trim() : "";
    if (question.length < 3 || question.length > 800) {
      throw new HttpError(400, "Nieprawidłowe pytanie do asystenta.");
    }
    if (body.correctedAnswer !== undefined) {
      const correctedAnswer = typeof body.correctedAnswer === "string" ? body.correctedAnswer.trim() : "";
      if (correctedAnswer.length < 3 || correctedAnswer.length > 2000) {
        throw new HttpError(400, "Poprawiona odpowiedź musi mieć od 3 do 2000 znaków.");
      }
      await saveLearnedAssistantAnswer({ question, answer: correctedAnswer, status: "pending" });
    } else if (answer.length > 0 && body.helpful === true) {
      await saveLearnedAssistantAnswer({ question, answer, status: "approved" });
    } else {
      throw new HttpError(400, "Nieprawidłowa ocena odpowiedzi.");
    }
    sendJson(response, 200, { saved: true });
    return;
  }

  if (method === "GET" && pathname === "/api/public-config") {
    sendJson(response, 200, {
      companyName: process.env.PUBLIC_COMPANY_NAME || "Komputer dla ciebie",
      address: process.env.PUBLIC_ADDRESS || "",
      email: process.env.PUBLIC_EMAIL || "",
      phone: process.env.PUBLIC_PHONE || "",
      domain: process.env.APP_ORIGIN || ""
    });
    return;
  }

  if (method === "POST" && (pathname === "/api/auth/register" || pathname === "/api/auth/login")) {
    assertSameOrigin(request);
    const action = pathname.endsWith("register") ? "register" : "login";
    applyRateLimit(request, action);
    const body = await readJson(request);

    if (action === "register") {
      const name = requiredText(body.name, "imię", 2, 60);
      const email = validateEmail(body.email);
      const password = validatePassword(body.password);
      try {
        await signUpWithEmail({ name, email, password });
      } catch (error) {
        throw mapAuthError(error, action);
      }
      clearRateLimit(request, action);
      sendJson(response, 202, { email });
      return;
    }

    const email = validateEmail(body.email);
    const password = typeof body.password === "string" ? body.password : "";
    if (Buffer.byteLength(password, "utf8") > 256) throw new HttpError(400, "Nieprawidłowy adres e-mail lub hasło.");
    let result;
    try {
      result = await signInWithPassword({ email, password });
    } catch (error) {
      throw mapAuthError(error, action);
    }
    if (!result.user || !result.user.id) throw new Error("Supabase Auth nie zwrócił konta użytkownika.");
    const user = await findUserById(result.user.id);
    if (!user) throw new Error("Nie znaleziono profilu użytkownika utworzonego w Supabase.");
    if (!user.email_verified_at || !user.email_confirmed_at) {
      throw new HttpError(403, "Potwierdź adres e-mail kodem wysłanym na skrzynkę.", "email_not_confirmed");
    }
    clearRateLimit(request, action);
    const session = await createLoginSession(request, response, user);
    sendJson(response, 200, session);
    return;
  }

  if (method === "POST" && pathname === "/api/auth/verify-email") {
    assertSameOrigin(request);
    applyRateLimit(request, "verify-email");
    const body = await readJson(request);
    const email = validateEmail(body.email);
    const token = requiredText(body.code, "kod", 6, 6);
    if (!/^\d{6}$/.test(token)) throw new HttpError(400, "Kod musi składać się z 6 cyfr.");

    let result;
    try {
      result = await verifySignupCode({ email, token });
    } catch (error) {
      throw mapAuthError(error, "verify");
    }
    if (!result.user || !result.user.id || !result.user.email_confirmed_at) {
      throw new HttpError(400, "Nie udało się potwierdzić adresu e-mail. Poproś o nowy kod.", "invalid_otp");
    }

    await markEmailVerified(result.user.id);
    const user = await findUserById(result.user.id);
    if (!user || !user.email_verified_at || !user.email_confirmed_at) {
      throw new Error("Nie udało się zapisać potwierdzenia adresu e-mail.");
    }
    clearRateLimit(request, "verify-email");
    const session = await createLoginSession(request, response, user);
    sendJson(response, 200, session);
    return;
  }

  if (method === "POST" && pathname === "/api/auth/resend-verification") {
    assertSameOrigin(request);
    applyRateLimit(request, "resend-verification", 3);
    const body = await readJson(request);
    const email = validateEmail(body.email);
    try {
      await resendSignupCode(email);
    } catch (error) {
      throw mapAuthError(error, "resend");
    }
    sendJson(response, 200, { email });
    return;
  }

  if (method === "GET" && pathname === "/api/auth/me") {
    const session = await requestSession(request);
    if (!session) throw new HttpError(401, "Nie jesteś zalogowany.");
    sendJson(response, 200, { user: safeUser(session) });
    return;
  }

  if (method === "POST" && pathname === "/api/auth/logout") {
    assertSameOrigin(request);
    const session = await requestSession(request);
    if (session) await deleteSession(session.tokenHash);
    response.setHeader("Set-Cookie", cookieHeader("", 0));
    sendJson(response, 200, { ok: true });
    return;
  }

  if (method === "GET" && pathname === "/api/client/requests") {
    const session = await requestSession(request);
    requireRole(session, "client");
    sendJson(response, 200, { requests: await listClientRequests(session.id) });
    return;
  }

  if (method === "POST" && pathname === "/api/client/requests") {
    assertSameOrigin(request);
    const session = await requestSession(request);
    requireRole(session, "client");
    const body = await readJson(request);
    const title = requiredText(body.title, "temat", 3, 100);
    const details = requiredText(body.details, "opis", 10, 4000);
    const budget = typeof body.budget === "string" ? body.budget.trim() : "";
    if (budget.length > 100) throw new HttpError(400, "Budżet może mieć maksymalnie 100 znaków.");
    const issueType = typeof body.issue_type === "string" ? body.issue_type : "";
    const orderNumber = typeof body.order_number === "string" ? body.order_number.trim() : "";
    const requestAction = typeof body.request_action === "string" ? body.request_action : "";
    const serialNumber = typeof body.serial_number === "string" ? body.serial_number.trim() : "";
    const attachments = Array.isArray(body.attachments) ? body.attachments.slice(0, 3) : [];
    const isServiceRequest = Boolean(issueType);
    if (isServiceRequest) {
      if (!issueTypes.has(issueType)) throw new HttpError(400, "Wybierz prawidłowy typ zgłoszenia.");
      if (orderNumber.length < 3 || orderNumber.length > 100) throw new HttpError(400, "Podaj numer zamówienia.");
      if (!requestActions.has(requestAction)) throw new HttpError(400, "Wybierz żądanie dla zgłoszenia.");
      if (serialNumber.length > 100) throw new HttpError(400, "Numer seryjny może mieć maksymalnie 100 znaków.");
        if (attachments.length !== (Array.isArray(body.attachments) ? body.attachments.length : 0)) {
          throw new HttpError(400, "Można dodać maksymalnie 3 załączniki.");
        }
        for (const attachment of attachments) {
          if (!attachment || typeof attachment.name !== "string" || typeof attachment.data !== "string") {
            throw new HttpError(400, "Nieprawidłowy format załącznika.");
          }
          if (!/^data:(image\/(?:jpeg|png|webp)|application\/pdf);base64,[A-Za-z0-9+/=]+$/.test(attachment.data)) {
            throw new HttpError(400, "Załącznik musi być JPG, PNG, WebP lub PDF.");
          }
          if (attachment.name.length > 150 || attachment.data.length > 700000) {
            throw new HttpError(400, "Załącznik może mieć maksymalnie około 500 KB.");
          }
        }
    } else {
      if (typeof body.payment_method !== "string" || !paymentMethods.has(body.payment_method)) {
        throw new HttpError(400, "Wybierz prawidłową formę płatności.");
      }
      if (typeof body.shipping_method !== "string" || !shippingMethods.has(body.shipping_method)) {
        throw new HttpError(400, "Wybierz prawidłowy sposób dostawy.");
      }
    }
    const totalMatch = details.match(/Suma konfiguracji:\s*([\d\s]+)\s*zł/i);
    const estimatedTotal = totalMatch ? Number(totalMatch[1].replace(/\s/g, "")) : null;
    if (estimatedTotal !== null && (!Number.isInteger(estimatedTotal) || estimatedTotal < 0)) {
      throw new HttpError(400, "Nieprawidłowa suma konfiguracji.");
    }
    const item = await addClientRequest({
      userId: session.id,
      title,
      details,
      budget,
      paymentMethod: isServiceRequest ? "" : body.payment_method,
      shippingMethod: isServiceRequest ? "" : body.shipping_method,
      estimatedTotal,
      issueType,
      orderNumber,
      requestAction,
      serialNumber,
      attachments
    });
    await sendNotification({
      event: "request.created",
      requestNumber: item.request_number,
      title: item.title,
      email: session.email,
      estimatedTotal
    });
    sendJson(response, 201, { request: item });
    return;
  }

  if (method === "GET" && pathname === "/api/admin/assistant-learning") {
    const session = await requestSession(request);
    requireRole(session, "admin");
    const status = new URL(request.url, `http://${request.headers.host || "localhost"}`).searchParams.get("status") || "pending";
    if (!["pending", "approved", "rejected"].includes(status)) {
      throw new HttpError(400, "Nieprawidłowy status wiedzy asystenta.");
    }
    sendJson(response, 200, { entries: await listAssistantLearning(status) });
    return;
  }

  const learningMatch = pathname.match(/^\/api\/admin\/assistant-learning\/(\d+)$/);
  if (method === "PATCH" && learningMatch) {
    assertSameOrigin(request);
    const session = await requestSession(request);
    requireRole(session, "admin");
    const body = await readJson(request);
    if (!["pending", "approved", "rejected"].includes(body.status)) {
      throw new HttpError(400, "Nieprawidłowy status wiedzy asystenta.");
    }
    const changed = await setAssistantLearningStatus(Number(learningMatch[1]), body.status);
    if (!changed) throw new HttpError(404, "Nie znaleziono wpisu wiedzy asystenta.");
    sendJson(response, 200, { ok: true });
    return;
  }

  if (method === "GET" && pathname === "/api/admin/overview") {
    const session = await requestSession(request);
    requireRole(session, "admin");
    const [counts, users, requests] = await Promise.all([
      getAdminCounts(),
      listAdminUsers(),
      listAdminRequests()
    ]);
    sendJson(response, 200, {
      counts,
      users,
      requests
    });
    return;
  }

  const updateMatch = pathname.match(/^\/api\/admin\/requests\/(\d+)$/);
  if (method === "PATCH" && updateMatch) {
    assertSameOrigin(request);
    const session = await requestSession(request);
    requireRole(session, "admin");
    const body = await readJson(request);
    if (!statuses.has(body.status)) throw new HttpError(400, "Nieprawidłowy status zgłoszenia.");
    const requestId = Number(updateMatch[1]);
    const changed = await setRequestStatus(requestId, body.status);
    if (!changed) throw new HttpError(404, "Nie znaleziono zgłoszenia.");
    const requests = await listAdminRequests();
    const updatedRequest = requests.find((item) => item.id === requestId);
    await sendNotification({
      event: "request.status_changed",
      requestNumber: updatedRequest?.request_number,
      status: body.status,
      email: updatedRequest?.client_email
    });
    sendJson(response, 200, { request: updatedRequest });
    return;
  }

  sendJson(response, 404, { error: "Nie znaleziono endpointu." });
}

function contentType(filePath) {
  const extension = path.extname(filePath).toLowerCase();
  const types = {
    ".css": "text/css; charset=utf-8",
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".glb": "model/gltf-binary",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".xml": "application/xml; charset=utf-8",
    ".txt": "text/plain; charset=utf-8",
    ".ico": "image/x-icon"
  };
  return types[extension] || "application/octet-stream";
}

function resolvePublicFile(pathname) {
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    throw new HttpError(400, "Nieprawidłowa ścieżka.");
  }
  if (decodedPath.includes("\0") || decodedPath.includes("\\")) throw new HttpError(400, "Nieprawidłowa ścieżka.");
  const relativePath = decodedPath === "/" ? "index.html" : decodedPath.replace(/^\/+/, "");
  const segments = relativePath.split("/");
  if (segments.some((segment) => !segment || segment.startsWith("."))) throw new HttpError(404, "Nie znaleziono strony.");
  if (segments.length === 1 && publicFiles.has(relativePath)) return path.join(root, relativePath);
  if (publicDirectories.has(segments[0])) {
    const filePath = path.resolve(root, ...segments);
    const fromRoot = path.relative(root, filePath);
    if (fromRoot.startsWith("..") || path.isAbsolute(fromRoot)) throw new HttpError(404, "Nie znaleziono pliku.");
    return filePath;
  }
  throw new HttpError(404, "Nie znaleziono strony.");
}

async function serveStatic(request, response, pathname) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    throw new HttpError(405, "Ta metoda nie jest obsługiwana.");
  }
  const filePath = resolvePublicFile(pathname);
  let content;
  try {
    content = await fs.readFile(filePath);
  } catch (error) {
    if (error.code === "ENOENT" || error.code === "EISDIR") throw new HttpError(404, "Nie znaleziono strony.");
    throw error;
  }

  response.writeHead(200, {
    "Content-Type": contentType(filePath),
    "Content-Length": content.length,
    "Cache-Control": "no-cache"
  });
  response.end(request.method === "HEAD" ? undefined : content);
}

const server = http.createServer(async (request, response) => {
  securityHeaders(response);
  const startedAt = Date.now();
  const method = request.method;
  const pathname = request.url?.split("?")[0] || "/";
  response.on("finish", () => {
    logEvent(response.statusCode >= 500 ? "error" : "info", "http_request_completed", {
      method,
      pathname,
      status: response.statusCode,
      durationMs: Date.now() - startedAt
    });
  });
  try {
    const url = new URL(request.url, `http://${request.headers.host || "localhost"}`);
    if (url.pathname.startsWith("/api/")) {
      await handleApi(request, response, url);
      return;
    }
    await serveStatic(request, response, url.pathname);
  } catch (error) {
    if (error instanceof HttpError) {
      sendJson(
        response,
        error.status,
        { error: error.message, ...(error.code ? { code: error.code } : {}) },
        error.status === 405 ? { Allow: "GET, HEAD" } : {}
      );
      return;
    }
    console.error("Request failed:", error);
    if (!response.headersSent) sendJson(response, 500, { error: "Wystąpił błąd serwera." });
    else response.destroy(error);
  }
});

server.on("error", async (error) => {
  logEvent("error", "server_start_failed", { message: error.message });
  console.error("Nie udało się uruchomić serwera:", error.message);
  await closeDatabase();
  process.exitCode = 1;
});

async function startServer() {
  try {
    validateSupabaseConfiguration();
    await initializeDatabase();
    for (const entry of assistantKnowledge) {
      await saveLearnedAssistantAnswer({
        question: entry.keywords[0],
        answer: entry.answer,
        status: "approved"
      });
    }
    server.listen(port, host, () => {
      logEvent("info", "server_started", { host, port });
      console.log(`Serwer działa pod adresem http://${host}:${port}`);
    });
  } catch (error) {
    logEvent("error", "server_initialization_failed", { message: error.message });
    console.error("Nie udało się uruchomić aplikacji. Sprawdź .env, konfigurację Supabase i supabase/schema.sql:", error.message);
    await closeDatabase();
    process.exitCode = 1;
  }
}

startServer();

function shutdown() {
  server.close(async () => {
    try {
      await closeDatabase();
      process.exit(0);
    } catch (error) {
      console.error("Nie udało się zamknąć połączenia z Supabase:", error.message);
      process.exit(1);
    }
  });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
