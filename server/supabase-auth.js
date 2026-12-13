function getConfiguration(useServiceRole = false) {
  const supabaseUrl = process.env.SUPABASE_URL;
  const apiKey = useServiceRole
    ? process.env.SUPABASE_SERVICE_ROLE_KEY
    : process.env.SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY;

  if (!supabaseUrl) throw new Error("Brak SUPABASE_URL w pliku .env.");
  if (!apiKey) {
    const keyName = useServiceRole
      ? "SUPABASE_SERVICE_ROLE_KEY"
      : "SUPABASE_PUBLISHABLE_KEY (lub starszy SUPABASE_ANON_KEY)";
    throw new Error(`Brak ${keyName} w pliku .env.`);
  }

  let parsedUrl;
  try {
    parsedUrl = new URL(supabaseUrl);
  } catch {
    throw new Error("SUPABASE_URL nie jest prawidłowym adresem URL.");
  }
  if (parsedUrl.protocol !== "https:" && !["localhost", "127.0.0.1"].includes(parsedUrl.hostname)) {
    throw new Error("SUPABASE_URL musi używać HTTPS.");
  }

  return { baseUrl: parsedUrl.origin, apiKey };
}

function validateSupabaseConfiguration() {
  getConfiguration();
}

class SupabaseAuthError extends Error {
  constructor(status, code, message) {
    super(message);
    this.name = "SupabaseAuthError";
    this.status = status;
    this.code = code;
  }
}

async function authRequest(path, body, useServiceRole = false) {
  const { baseUrl, apiKey } = getConfiguration(useServiceRole);
  let response;
  try {
    response = await fetch(`${baseUrl}/auth/v1/${path}`, {
      method: "POST",
      headers: {
        apikey: apiKey,
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body)
    });
  } catch (error) {
    const connectionError = new Error("Nie udało się połączyć z Supabase Auth.");
    connectionError.cause = error;
    throw connectionError;
  }

  const responseText = await response.text();
  let result = {};
  if (responseText) {
    try {
      result = JSON.parse(responseText);
    } catch {
      throw new Error("Supabase Auth zwrócił nieprawidłową odpowiedź.");
    }
    if (!result || typeof result !== "object" || Array.isArray(result)) {
      throw new Error("Supabase Auth zwrócił nieprawidłową odpowiedź.");
    }
  }

  if (!response.ok) {
    const message = result.msg || result.message || result.error_description || result.error;
    throw new SupabaseAuthError(
      response.status,
      result.code || result.error_code || result.error,
      typeof message === "string" ? message : "Żądanie do Supabase Auth nie powiodło się."
    );
  }

  return result;
}

function signUpWithEmail({ name, email, password }) {
  return authRequest("signup", { email, password, data: { name } });
}

function signInWithPassword({ email, password }) {
  return authRequest("token?grant_type=password", { email, password });
}

function verifySignupCode({ email, token }) {
  return authRequest("verify", { email, token, type: "signup" });
}

function resendSignupCode(email) {
  return authRequest("resend", { email, type: "signup" });
}

async function createAdminAuthUser({ name, email, password }) {
  const result = await authRequest("admin/users", {
    email,
    password,
    email_confirm: false,
    user_metadata: { name }
  }, true);
  return result.user || result;
}

module.exports = {
  SupabaseAuthError,
  createAdminAuthUser,
  resendSignupCode,
  signInWithPassword,
  signUpWithEmail,
  validateSupabaseConfiguration,
  verifySignupCode
};
