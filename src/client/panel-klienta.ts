const statusLabels = {
  new: "Nowe",
  reviewing: "W trakcie analizy",
  quoted: "Wycena przygotowana",
  in_progress: "W realizacji",
  completed: "Zakończone",
  cancelled: "Anulowane"
};

const issueTypeLabels = {
  return: "Zwrot towaru",
  complaint: "Reklamacja",
  repair: "Naprawa lub diagnoza"
};

const requestActionLabels = {
  refund: "Zwrot płatności",
  exchange: "Wymiana części lub zestawu",
  repair: "Naprawa usterki",
  return: "Wydanie bezpłatnego zwrotu"
};

const clientStatus = document.querySelector("#client-status");
const requestList = document.querySelector("#request-list");
const documentsSection = document.querySelector<HTMLElement>("#example-documents");
const documentsStatus = document.querySelector<HTMLElement>("#documents-status");
const exampleDocuments = new Map([
  ["invoice", {
    filename: "wzor-faktury.txt",
    content: `WZÓR FAKTURY — PRZYKŁAD, NIE JEST DOKUMENTEM SPRZEDAŻY

Numer i data wystawienia: [do uzupełnienia]
Data sprzedaży: [do uzupełnienia]
Sprzedawca i dane identyfikacyjne: [do uzupełnienia]
Nabywca i wymagane dane: [do uzupełnienia]
Pozycje, ilość i ceny: [do uzupełnienia]
Podatki i kwota do zapłaty: [do uzupełnienia]
Forma i termin płatności: [do uzupełnienia]

Wzór nie jest fakturą, potwierdzeniem płatności ani dokumentem księgowym.
Przed rzeczywistą sprzedażą sposób fakturowania należy ustalić z księgowym.`
  }],
  ["receipt", {
    filename: "wzor-paragonu.txt",
    content: `WZÓR PARAGONU — PRZYKŁAD, NIE JEST PARAGONEM FISKALNYM

Sprzedawca: [do uzupełnienia]
Data i godzina sprzedaży: [do uzupełnienia]
Pozycje, ilość i ceny: [do uzupełnienia]
Podatki i kwota: [do uzupełnienia]
Forma płatności: [do uzupełnienia]

To jedynie ilustracja; nie jest dowodem zakupu ani dokumentem fiskalnym.
Sposób ewidencjonowania sprzedaży należy ustalić z księgowym.`
  }],
  ["protocol", {
    filename: "wzor-protokolu.txt",
    content: `WZÓR PROTOKOŁU MONTAŻU I TESTÓW — PRZYKŁAD

Numer zamówienia: [do uzupełnienia]
Data i osoba wykonująca: [do uzupełnienia]
Zestaw i numery seryjne podzespołów: [do uzupełnienia]

Montaż i kontrola połączeń: [wynik, uwagi]
Uruchomienie i wykrycie podzespołów: [wynik, uwagi]
Test pamięci: [narzędzie, czas, wynik]
Test obciążeniowy i temperatury: [narzędzie, czas, wynik]
Kontrola portów i pozostałe testy: [wynik, uwagi]
Uwagi i podpis osoby wykonującej: [do uzupełnienia]

To pusty wzór. Nie potwierdza wykonania montażu ani testów.`
  }],
  ["warranty", {
    filename: "wzor-gwarancji-i-zgloszenia.txt",
    content: `WZÓR WARUNKÓW GWARANCJI I ZGŁOSZENIA USTERKI — PRZYKŁAD

Gwarant i dane kontaktowe: [do uzupełnienia]
Produkt i numer seryjny: [do uzupełnienia]
Okres, zakres i warunki gwarancji: [do ustalenia]
Sposób realizacji oraz terminy: [do ustalenia]
Adres lub inny sposób zgłoszenia: [do ustalenia]

Przykładowe informacje do zgłoszenia usterki:
- Numer zamówienia lub dowód zakupu: [do uzupełnienia]
- Opis objawów i okoliczności: [do uzupełnienia]
- Dane kontaktowe: [do uzupełnienia]
- Zdjęcia lub inne informacje, jeśli przydatne: [do uzupełnienia]

Ten wzór nie udziela gwarancji. Warunki wymagają ustalenia i weryfikacji prawnej.
Gwarancja nie wyłącza ustawowych praw konsumenta wobec sprzedawcy.`
  }]
]);
const paymentMethodLabels = {
  bank_transfer: "Przelew tradycyjny",
  blik: "BLIK",
  card: "Karta płatnicza",
  cash_on_delivery: "Płatność za pobraniem"
};
const shippingMethodLabels = {
  courier: "Kurier — 25 zł",
  parcel_locker: "Paczkomat — 25 zł",
  personal_pickup: "Odbiór osobisty — 0 zł"
};

function incomingOrderParams() {
  const query = new URLSearchParams(window.location.search);
  const configuration = query.get("konfiguracja");
  if (configuration && configuration.length <= 4000) {
    return new URLSearchParams({ konfiguracja: configuration });
  }

  const readySet = query.get("zestaw");
  if (readySet && /^[A-Za-z0-9-]{1,40}$/.test(readySet)) {
    return new URLSearchParams({ zestaw: readySet });
  }
  return new URLSearchParams();
}

function redirectToLogin() {
  const query = incomingOrderParams().toString();
  window.location.replace(`logowanie.html${query ? `?${query}` : ""}`);
}

async function loadReadySet(readySet) {
  const response = await fetch("gotowe-komputery.html", { credentials: "same-origin" });
  if (!response.ok) throw new Error("Nie udało się wczytać specyfikacji gotowego zestawu.");
  const source = new DOMParser().parseFromString(await response.text(), "text/html");
  const readyPageUrl = new URL("gotowe-komputery.html", window.location.href);
  const orderLink = Array.from(source.querySelectorAll("a[href]")).find((link) => {
    try {
      return new URL(link.getAttribute("href"), readyPageUrl).searchParams.get("zestaw") === readySet;
    } catch {
      return false;
    }
  });
  const build = orderLink?.closest(".gaming-option") || orderLink?.closest("#start-specs-panel");
  const name = build?.querySelector("h4, h3");
  if (!build || !name) throw new Error("Nie znaleziono wybranego gotowego zestawu.");

  const description = build.querySelector("p")?.textContent.trim();
  const components = Array.from(build.querySelectorAll(".spec-list li"), (item) => `- ${item.textContent.trim()}`);
  const system = build.querySelector(".spec-os")?.textContent.trim();
  const price = build.querySelector(".spec-budget strong")?.textContent.trim()
    || orderLink.textContent.replace(/^\s*Wybieram za\s*/, "").replace(/\s*↗\s*$/, "").trim();
  const details = [
    `Gotowy zestaw: ${name.textContent.trim()}`,
    description,
    "Podzespoły:",
    ...components,
    system,
    `Cena zestawu: ${price}`,
    "Proszę o potwierdzenie dostępności i ostatecznej ceny."
  ].filter(Boolean).join("\n");
  return { title: `Gotowy zestaw: ${name.textContent.trim()}`, details, budget: price };
}

async function prefillIncomingOrder() {
  const query = incomingOrderParams();
  const configuration = query.get("konfiguracja");
  const readySet = query.get("zestaw");
  if (!configuration && !readySet) return;

  try {
    const order = configuration
      ? { title: "Własny zestaw komputerowy", details: configuration, budget: "" }
      : await loadReadySet(readySet);
    document.querySelector("#request-title").value = order.title;
    document.querySelector("#request-budget").value = order.budget;
    document.querySelector("#request-details").value = order.details;
    showClientStatus("Specyfikacja została dodana. Wybierz preferencje płatności i dostawy przed wysłaniem zgłoszenia.", "success");
  } catch (error) {
    showClientStatus(error.message, "error");
  }
}

async function clientApi(url, options = {}) {
  let response;
  try {
    response = await fetch(url, {
      credentials: "same-origin",
      ...options,
      headers: { ...(options.headers || {}), ...(options.body ? { "Content-Type": "application/json" } : {}) }
    });
  } catch {
    throw new Error("Nie można połączyć się z serwerem. Sprawdź, czy działa polecenie „npm start”.");
  }

  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(result.error || "Wystąpił błąd.");
    error.status = response.status;
    throw error;
  }
  return result;
}

function showClientStatus(message, type = "") {
  clientStatus.textContent = message;
  clientStatus.classList.toggle("error", type === "error");
  clientStatus.classList.toggle("success", type === "success");
}

function displayDate(timestamp) {
  return new Intl.DateTimeFormat("pl-PL", { dateStyle: "medium", timeStyle: "short" }).format(new Date(timestamp));
}

function renderRequests(requests) {
  requestList.replaceChildren();
  if (!requests.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "Nie masz jeszcze zgłoszeń. Wyślij pierwsze przez formularz.";
    requestList.append(empty);
    return;
  }

  requests.forEach((request) => {
    const card = document.createElement("article");
    card.className = "request-item";

    const head = document.createElement("div");
    head.className = "request-item-head";
    const identity = document.createElement("div");
    identity.className = "request-identity";
    const title = document.createElement("h3");
    title.textContent = request.title;
    const number = document.createElement("small");
    number.textContent = request.request_number ? `Nr: ${request.request_number}` : `Nr: ZN-${request.id}`;
    const badge = document.createElement("span");
    badge.className = "status-badge";
    badge.textContent = statusLabels[request.status] || "Nieznany status";
    identity.append(number, title);
    head.append(identity, badge);

    const details = document.createElement("p");
    details.textContent = request.details;
    const meta = document.createElement("div");
    meta.className = "request-meta";
    const metaParts = [displayDate(request.created_at)];
    if (request.budget) metaParts.push(`Budżet: ${request.budget}`);
    if (paymentMethodLabels[request.payment_method]) {
      metaParts.push(`Płatność: ${paymentMethodLabels[request.payment_method]}`);
    }
    if (shippingMethodLabels[request.shipping_method]) {
      metaParts.push(`Dostawa: ${shippingMethodLabels[request.shipping_method]}`);
    }
    if (issueTypeLabels[request.issue_type]) {
      metaParts.push(`Typ: ${issueTypeLabels[request.issue_type]}`);
    }
    if (request.order_number) metaParts.push(`Zamówienie: ${request.order_number}`);
    if (requestActionLabels[request.request_action]) {
      metaParts.push(`Żądanie: ${requestActionLabels[request.request_action]}`);
    }
    if (request.serial_number) metaParts.push(`Seryjny: ${request.serial_number}`);
    metaParts.forEach((text) => {
      const item = document.createElement("span");
      item.textContent = text;
      meta.append(item);
    });
    card.append(head, details, meta);
    if (request.estimated_total) {
      const total = document.createElement("p");
      total.className = "request-total";
      total.textContent = `Pełna suma: ${new Intl.NumberFormat("pl-PL", { style: "currency", currency: "PLN", maximumFractionDigits: 0 }).format(Number(request.estimated_total))}`;
      card.append(total);
    }
    const history = Array.isArray(request.status_history) ? request.status_history : [];
    if (history.length) {
      const timeline = document.createElement("div");
      timeline.className = "request-history";
      history.forEach((entry) => {
        const item = document.createElement("span");
        item.textContent = `${displayDate(entry.at)} — ${statusLabels[entry.status] || entry.status}`;
        timeline.append(item);
      });
      card.append(timeline);
    }
    requestList.append(card);
  });
}

async function loadRequests() {
  requestList.replaceChildren();
  const loading = document.createElement("p");
  loading.className = "empty-state";
  loading.textContent = "Ładowanie zgłoszeń…";
  requestList.append(loading);

  try {
    const result = await clientApi("/api/client/requests");
    renderRequests(result.requests);
  } catch (error) {
    if (error.status === 401) {
      redirectToLogin();
      return;
    }
    showClientStatus(error.message, "error");
    requestList.replaceChildren();
  }
}

async function initializeClientPanel() {
  try {
    const result = await clientApi("/api/auth/me");
    if (result.user.role !== "client") {
      window.location.replace(result.user.role === "admin" ? "panel-admina.html" : "logowanie.html");
      return;
    }
    document.querySelector("#client-name").textContent = result.user.name;
    document.querySelector("#client-email").textContent = result.user.email;
    documentsSection.hidden = false;
    await prefillIncomingOrder();
    await loadRequests();
  } catch (error) {
    if (error.status === 401) {
      redirectToLogin();
      return;
    }
    showClientStatus(error.message, "error");
  }
}

document.querySelector("#request-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  showClientStatus("");
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  if (!form.checkValidity()) {
    form.reportValidity();
    showClientStatus("Uzupełnij wszystkie wymagane pola poprawnie.", "error");
    return;
  }
  const data = Object.fromEntries(new FormData(form).entries());
  data.title = String(data.title).trim();
  data.budget = String(data.budget).trim();
  data.details = String(data.details).trim();
  if (String(data.title).length < 3 || String(data.details).length < 10) {
    showClientStatus("Temat musi mieć co najmniej 3 znaki, a szczegóły 10 znaków.", "error");
    return;
  }
  button.disabled = true;

  try {
    await clientApi("/api/client/requests", { method: "POST", body: JSON.stringify(data) });
    window.history.replaceState(null, "", window.location.pathname);
    form.reset();
    showClientStatus("Zgłoszenie zostało zapisane. Administrator zobaczy podzespoły oraz wybrane opcje płatności i dostawy.", "success");
    await loadRequests();
  } catch (error) {
    if (error.status === 401) {
      redirectToLogin();
      return;
    }
    showClientStatus(error.message, "error");
  } finally {
    button.disabled = false;
  }
});

document.querySelector("#refresh-requests").addEventListener("click", loadRequests);
async function readServiceAttachments(input: HTMLInputElement) {
  const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp", "application/pdf"]);
  const files = Array.from(input.files || []).slice(0, 3);
  if ((input.files?.length || 0) > 3) throw new Error("Możesz dodać maksymalnie 3 załączniki.");
  const attachments = [];
  for (const file of files) {
    if (!allowedTypes.has(file.type)) throw new Error(`${file.name}: wybierz plik JPG, PNG, WebP lub PDF.`);
    if (file.size > 500 * 1024) throw new Error(`${file.name}: plik może mieć maksymalnie około 500 KB.`);
    const data = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error(`Nie udało się odczytać pliku ${file.name}.`));
      reader.readAsDataURL(file);
    });
    attachments.push({ name: file.name, type: file.type, data });
  }
  return attachments;
}

const serviceRequestForm = document.querySelector<HTMLFormElement>("#service-request-form");
const serviceRequestStatus = document.querySelector<HTMLElement>("#service-request-status");

serviceRequestForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!serviceRequestForm.checkValidity()) {
    serviceRequestForm.reportValidity();
    return;
  }
  const button = serviceRequestForm.querySelector<HTMLButtonElement>('button[type="submit"]');
  const data = Object.fromEntries(new FormData(serviceRequestForm).entries());
  const titleType = issueTypeLabels[data.issue_type] || "Zwrot lub reklamacja";
  const details = [
    `Rodzaj zgłoszenia: ${titleType}`,
    `Numer zamówienia: ${String(data.order_number).trim()}`,
    `Żądanie: ${requestActionLabels[data.request_action] || String(data.request_action)}`,
    `Numer seryjny lub część: ${String(data.serial_number).trim() || "nie podano"}`,
    "",
    `Opis: ${String(data.details).trim()}`
  ].join("\n");

  button.disabled = true;
  try {
    const attachmentInput = serviceRequestForm.querySelector<HTMLInputElement>("#service-attachments");
    const attachments = await readServiceAttachments(attachmentInput);
    await clientApi("/api/client/requests", {
      method: "POST",
      body: JSON.stringify({
        title: `${titleType}: ${String(data.order_number).trim()}`,
        details,
        budget: "",
        payment_method: "",
        shipping_method: "",
        issue_type: data.issue_type,
        order_number: data.order_number,
        request_action: data.request_action,
        serial_number: data.serial_number || "",
        attachments
      })
    });
    serviceRequestForm.reset();
    serviceRequestStatus.textContent = "Zgłoszenie zwrotu lub reklamacji zostało wysłane i pojawi się w historii.";
    serviceRequestStatus.className = "panel-status success";
    await loadRequests();
  } catch (error) {
    serviceRequestStatus.textContent = error.message || "Nie udało się wysłać zgłoszenia.";
    serviceRequestStatus.className = "panel-status error";
  } finally {
    button.disabled = false;
  }
});
documentsSection.addEventListener("click", async (event) => {
  const button = event.target instanceof Element ? event.target.closest<HTMLButtonElement>("button[data-document]") : null;
  if (!button) return;
  const example = exampleDocuments.get(button.dataset.document);
  if (!example) {
    documentsStatus.textContent = "Nie znaleziono wzoru dokumentu.";
    documentsStatus.classList.add("error");
    return;
  }
  documentsStatus.textContent = "";
  documentsStatus.classList.remove("error");
  button.disabled = true;
  try {
    const result = await clientApi("/api/auth/me");
    if (result.user.role !== "client") {
      redirectToLogin();
      return;
    }
    const blob = new Blob(["\uFEFF", example.content, "\n"], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = example.filename;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    documentsStatus.textContent = "Przygotowano przykładowy wzór do pobrania.";
  } catch (error) {
    if (error.status === 401) {
      redirectToLogin();
      return;
    }
    documentsStatus.textContent = error.message;
    documentsStatus.classList.add("error");
  } finally {
    button.disabled = false;
  }
});
document.querySelector("#logout-button").addEventListener("click", async () => {
  try {
    await clientApi("/api/auth/logout", { method: "POST", body: "{}" });
  } catch (error) {
    showClientStatus(error.message, "error");
  } finally {
    window.location.replace("logowanie.html");
  }
});

initializeClientPanel();

export {}
