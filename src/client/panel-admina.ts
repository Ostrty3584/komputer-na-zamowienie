const statusLabels = {
  new: "Nowe",
  reviewing: "W trakcie analizy",
  quoted: "Wycena przygotowana",
  in_progress: "W realizacji",
  completed: "Zakończone",
  cancelled: "Anulowane"
};
const availableStatuses = Object.entries(statusLabels);
const adminStatus = document.querySelector("#admin-status");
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
const componentCategoryLabels = new Map([
  ["procesor", "Procesor"],
  ["cpu", "Procesor"],
  ["płyta główna", "Płyta główna"],
  ["karta graficzna", "Karta graficzna"],
  ["grafika", "Karta graficzna"],
  ["pamięć", "Pamięć RAM"],
  ["pamięć ram", "Pamięć RAM"],
  ["ram", "Pamięć RAM"],
  ["chłodzenie", "Chłodzenie procesora"],
  ["chłodzenie procesora", "Chłodzenie procesora"],
  ["dysk główny", "Dysk główny"],
  ["dysk", "Dysk główny"],
  ["dodatkowy dysk", "Dodatkowy dysk"],
  ["dysk na projekty", "Dodatkowy dysk"],
  ["zasilacz", "Zasilacz"],
  ["obudowa", "Obudowa"],
  ["monitor", "Monitor"],
  ["system", "System operacyjny"],
  ["system operacyjny", "System operacyjny"],
  ["windows 11 home", "System operacyjny"],
  ["montaż i testy", "Montaż i testy"],
  ["cena zestawu", "Cena zestawu"],
  ["cena orientacyjna", "Cena zestawu"],
  ["szacunkowa suma", "Suma konfiguracji"]
]);

async function adminApi(url, options = {}) {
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

function showAdminStatus(message, type = "") {
  adminStatus.textContent = message;
  adminStatus.classList.toggle("error", type === "error");
  adminStatus.classList.toggle("success", type === "success");
}

function displayDate(timestamp) {
  return new Intl.DateTimeFormat("pl-PL", { dateStyle: "medium", timeStyle: "short" }).format(new Date(timestamp));
}

function formatRequestCount(count) {
  const lastDigit = count % 10;
  const lastTwoDigits = count % 100;
  if (count === 1) return "1 zgłoszenie";
  if (lastDigit >= 2 && lastDigit <= 4 && (lastTwoDigits < 12 || lastTwoDigits > 14)) {
    return `${count} zgłoszenia`;
  }
  return `${count} zgłoszeń`;
}

async function loadSourcePage(url) {
  const response = await fetch(url, { credentials: "same-origin" });
  if (!response.ok) throw new Error(`Nie udało się wczytać strony ${url}.`);
  const markup = await response.text();
  return new DOMParser().parseFromString(markup, "text/html");
}

function renderComponentOverview(documentPage) {
  const componentCards = documentPage.querySelectorAll(".component-card");
  if (!componentCards.length) throw new Error("Nie znaleziono listy podzespołów w konfiguratorze.");

  const overview = document.querySelector("#component-overview");
  overview.replaceChildren();
  componentCards.forEach((card) => {
    const title = card.querySelector(".component-title h2");
    const requirement = card.querySelector(".component-title span");
    if (!title || !requirement) return;

    const item = document.createElement("article");
    item.className = "catalog-card";
    const heading = document.createElement("div");
    heading.className = "catalog-card-heading";
    const name = document.createElement("h3");
    name.textContent = title.textContent.trim();
    const badge = document.createElement("span");
    badge.className = "catalog-badge";
    badge.textContent = requirement.textContent.trim();
    heading.append(name, badge);
    item.append(heading);

    const description = card.querySelector("p");
    if (description) {
      const detail = document.createElement("p");
      detail.textContent = description.textContent.trim();
      item.append(detail);
    }
    overview.append(item);
  });
}

function readReadyBuild(category, option) {
  const name = option.querySelector("h4");
  const description = option.querySelector("p");
  if (!name) return null;
  return {
    category,
    label: option.querySelector(".build-label")?.textContent.trim() || category,
    name: name.textContent.trim(),
    description: description?.textContent.trim() || "",
    specs: Array.from(option.querySelectorAll(".spec-list li"), (item) => {
      const label = item.querySelector("strong");
      const value = label
        ? item.textContent.slice(label.textContent.length).replace(/^\s*:\s*/, "").trim()
        : item.textContent.trim();
      return { label: label?.textContent.trim().replace(/:$/, "") || "", value };
    }),
    system: option.querySelector(".spec-os")?.textContent.trim() || "",
    price: option.querySelector(".spec-budget strong")?.textContent.trim()
      || option.querySelector(".button")?.textContent.replace(/\s*↗\s*$/, "").trim()
      || ""
  };
}

function readReadyBuilds(documentPage) {
  const builds = [];
  const startPanel = documentPage.querySelector("#start-specs-panel");
  const startContent = startPanel?.querySelector(".spec-content");
  const startName = startContent?.querySelector("h3");
  if (startContent && startName) {
    builds.push({
      category: "Start",
      label: startContent.querySelector(".eyebrow")?.textContent.trim() || "Start",
      name: startName.textContent.trim(),
      description: startContent.querySelector("p")?.textContent.trim() || "",
      specs: Array.from(startContent.querySelectorAll(".spec-list li"), (item) => {
        const label = item.querySelector("strong");
        const value = label
          ? item.textContent.slice(label.textContent.length).trim()
          : item.textContent.trim();
        return { label: label?.textContent.trim().replace(/:$/, "") || "", value };
      }),
      system: startContent.querySelector(".spec-os")?.textContent.trim() || "",
      price: startContent.querySelector(".spec-budget strong")?.textContent.trim() || ""
    });
  }

  [
    { id: "#gaming-specs-panel", category: "Gaming" },
    { id: "#creator-specs-panel", category: "Creator" }
  ].forEach(({ id, category }) => {
    const section = documentPage.querySelector(id);
    section?.querySelectorAll(".gaming-option").forEach((option) => {
      const build = readReadyBuild(category, option);
      if (build) builds.push(build);
    });
  });

  if (!builds.length) throw new Error("Nie znaleziono gotowych zestawów.");
  return builds;
}

function renderReadyBuilds(builds) {
  const container = document.querySelector("#ready-builds");
  container.replaceChildren();
  builds.forEach((build) => {
    const card = document.createElement("article");
    card.className = "catalog-card ready-build-card";

    const category = document.createElement("span");
    category.className = "card-kicker";
    category.textContent = `${build.category} · ${build.label}`;
    const heading = document.createElement("h3");
    heading.textContent = build.name;
    card.append(category, heading);

    if (build.description) {
      const description = document.createElement("p");
      description.textContent = build.description;
      card.append(description);
    }

    if (build.price) {
      const price = document.createElement("p");
      price.className = "ready-build-price";
      price.textContent = build.price;
      card.append(price);
    }

    const specs = document.createElement("ul");
    specs.className = "ready-build-specs";
    build.specs.forEach(({ label, value }) => {
      const item = document.createElement("li");
      if (label) {
        const name = document.createElement("strong");
        name.textContent = `${label}: `;
        item.append(name);
      }
      item.append(document.createTextNode(value));
      specs.append(item);
    });
    card.append(specs);

    if (build.system) {
      const system = document.createElement("p");
      system.className = "ready-build-system";
      system.textContent = build.system;
      card.append(system);
    }
    container.append(card);
  });
}

async function loadComputerCatalog() {
  const status = document.querySelector("#catalog-status");
  status.textContent = "Ładowanie katalogu…";
  try {
    const [configuratorPage, readyPage] = await Promise.all([
      loadSourcePage("konfigurator.html"),
      loadSourcePage("gotowe-komputery.html")
    ]);
    renderComponentOverview(configuratorPage);
    const builds = readReadyBuilds(readyPage);
    renderReadyBuilds(builds);
    status.textContent = `Wczytano ${builds.length} gotowych zestawów.`;
  } catch (error) {
    status.textContent = `Nie udało się wczytać katalogu: ${error.message}`;
  }
}

function createCell(text, className = "") {
  const cell = document.createElement("td");
  if (className) cell.className = className;
  cell.textContent = text;
  return cell;
}

function parseRequestDetails(details) {
  const categories = new Map();
  const notes = [];
  const ignoredLabels = new Set(["gotowy zestaw", "podzespoły", "proszę o wycenę własnej konfiguracji"]);

  String(details || "").split(/\r?\n/).forEach((rawLine) => {
    const line = rawLine.trim().replace(/^[-•]\s*/, "");
    if (!line) return;

    const separator = line.indexOf(":");
    if (separator < 0) {
      notes.push(line);
      return;
    }

    const sourceLabel = line.slice(0, separator).trim().toLocaleLowerCase("pl-PL").replace(/\s+/g, " ");
    const value = line.slice(separator + 1).trim();
    if (ignoredLabels.has(sourceLabel) || !value) return;

    const category = componentCategoryLabels.get(sourceLabel);
    if (!category) {
      notes.push(line);
      return;
    }
    if (!categories.has(category)) categories.set(category, []);
    categories.get(category).push(value);
  });

  return { categories: Array.from(categories.entries()), notes };
}

function renderRequestDetails(container, details) {
  const parsed = parseRequestDetails(details);
  if (parsed.categories.length) {
    const section = document.createElement("section");
    section.className = "admin-order-components";
    const heading = document.createElement("h4");
    heading.textContent = "Wybrane podzespoły";
    const grid = document.createElement("div");
    grid.className = "admin-component-grid";

    parsed.categories.forEach(([category, parts]) => {
      const card = document.createElement("article");
      card.className = "admin-component-category";
      const categoryName = document.createElement("h5");
      categoryName.textContent = category;
      const list = document.createElement("ul");
      parts.forEach((part) => {
        const item = document.createElement("li");
        item.textContent = part;
        list.append(item);
      });
      card.append(categoryName, list);
      grid.append(card);
    });

    section.append(heading, grid);
    container.append(section);
  }

  if (parsed.notes.length) {
    const notes = document.createElement("section");
    notes.className = "admin-order-notes";
    const heading = document.createElement("h4");
    heading.textContent = "Dodatkowe informacje";
    const text = document.createElement("p");
    text.textContent = parsed.notes.join("\n");
    notes.append(heading, text);
    container.append(notes);
  }
}

function renderRequests(requests) {
  const container = document.querySelector("#requests-list");
  container.replaceChildren();
  if (!requests.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "Brak zgłoszeń.";
    container.append(empty);
    return;
  }

  const clients = new Map();
  requests.forEach((request) => {
    const key = String(request.client_id || request.client_email || request.id);
    if (!clients.has(key)) {
      clients.set(key, {
        name: request.client_name || "Klient",
        email: request.client_email || "",
        requests: []
      });
    }
    clients.get(key).requests.push(request);
  });

  clients.forEach((client) => {
    const group = document.createElement("details");
    group.className = "client-order-group";
    group.open = true;

    const summary = document.createElement("summary");
    summary.className = "client-order-summary";
    const identity = document.createElement("div");
    identity.className = "client-order-identity";
    const name = document.createElement("h3");
    name.textContent = client.name;
    const email = document.createElement("span");
    email.textContent = client.email;
    identity.append(name, email);
    const count = document.createElement("span");
    count.className = "client-order-count";
    count.textContent = formatRequestCount(client.requests.length);
    summary.append(identity, count);

    const orderList = document.createElement("div");
    orderList.className = "client-order-content";
    client.requests.forEach((request) => {
      const order = document.createElement("article");
      order.className = "admin-order-card";

      const header = document.createElement("div");
      header.className = "admin-order-head";
      const title = document.createElement("h4");
      title.textContent = request.title;
      const number = document.createElement("span");
      number.className = "admin-order-number";
      number.textContent = request.request_number ? `Nr: ${request.request_number}` : `Nr: ZN-${request.id}`;
      header.append(title, number);

      const statusControl = document.createElement("label");
      statusControl.className = "admin-order-status";
      const statusLabel = document.createElement("span");
      statusLabel.textContent = "Status zgłoszenia";
      const select = document.createElement("select");
      select.setAttribute("aria-label", `Status zgłoszenia: ${request.title} — ${client.name}`);
      availableStatuses.forEach(([value, label]) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = label;
        select.append(option);
      });
      select.value = request.status;
      select.addEventListener("change", async () => {
        select.disabled = true;
        try {
          await adminApi(`/api/admin/requests/${request.id}`, {
            method: "PATCH",
            body: JSON.stringify({ status: select.value })
          });
          showAdminStatus(`Zmieniono status zgłoszenia „${request.title}”.`, "success");
        } catch (error) {
          showAdminStatus(error.message, "error");
          await loadAdminData();
        } finally {
          select.disabled = false;
        }
      });
      statusControl.append(statusLabel, select);
      header.append(statusControl);

      const meta = document.createElement("div");
      meta.className = "admin-order-meta";
      const date = document.createElement("span");
      date.textContent = displayDate(request.created_at);
      meta.append(date);
      if (request.budget) {
        const budget = document.createElement("span");
        budget.textContent = `Budżet: ${request.budget}`;
        meta.append(budget);
      }
      if (paymentMethodLabels[request.payment_method]) {
        const payment = document.createElement("span");
        payment.textContent = `Płatność: ${paymentMethodLabels[request.payment_method]}`;
        meta.append(payment);
      }
      if (shippingMethodLabels[request.shipping_method]) {
        const shipping = document.createElement("span");
        shipping.textContent = `Dostawa: ${shippingMethodLabels[request.shipping_method]}`;
        meta.append(shipping);
      }
      if (issueTypeLabels[request.issue_type]) {
        const issueType = document.createElement("span");
        issueType.textContent = `Typ: ${issueTypeLabels[request.issue_type]}`;
        meta.append(issueType);
      }
      if (request.order_number) {
        const orderNumber = document.createElement("span");
        orderNumber.textContent = `Zamówienie: ${request.order_number}`;
        meta.append(orderNumber);
      }
      if (requestActionLabels[request.request_action]) {
        const action = document.createElement("span");
        action.textContent = `Żądanie: ${requestActionLabels[request.request_action]}`;
        meta.append(action);
      }
      if (request.serial_number) {
        const serialNumber = document.createElement("span");
        serialNumber.textContent = `Numer seryjny: ${request.serial_number}`;
        meta.append(serialNumber);
      }
      if (Array.isArray(request.attachments) && request.attachments.length) {
        const attachments = document.createElement("div");
        attachments.className = "admin-order-notes";
        const heading = document.createElement("h4");
        heading.textContent = "Załączniki";
        const list = document.createElement("div");
        list.className = "learning-actions";
        request.attachments.forEach((attachment) => {
          const link = document.createElement("a");
          link.className = "button button-secondary";
          link.textContent = attachment.name || "Pobierz załącznik";
          link.href = attachment.data;
          link.download = attachment.name || "zalacznik";
          list.append(link);
        });
        attachments.append(heading, list);
        card.append(attachments);
      }
      if (request.estimated_total) {
        const total = document.createElement("span");
        total.textContent = `Pełna suma: ${new Intl.NumberFormat("pl-PL", { style: "currency", currency: "PLN", maximumFractionDigits: 0 }).format(Number(request.estimated_total))}`;
        meta.append(total);
      }
      const history = Array.isArray(request.status_history) ? request.status_history : [];
      if (history.length) {
        const timeline = document.createElement("div");
        timeline.className = "admin-order-history";
        history.forEach((entry) => {
          const item = document.createElement("span");
          item.textContent = `${displayDate(entry.at)} — ${statusLabels[entry.status] || entry.status}`;
          timeline.append(item);
        });
        meta.append(timeline);
      }

      const detailContainer = document.createElement("div");
      detailContainer.className = "admin-order-detail";
      renderRequestDetails(detailContainer, request.details);
      order.append(header, meta, detailContainer);
      orderList.append(order);
    });

    group.append(summary, orderList);
    container.append(group);
  });
}

function renderClients(users) {
  const body = document.querySelector("#clients-table");
  body.replaceChildren();
  if (!users.length) {
    const row = document.createElement("tr");
    const cell = createCell("Brak zarejestrowanych klientów.", "empty-state");
    cell.colSpan = 4;
    row.append(cell);
    body.append(row);
    return;
  }

  users.forEach((user) => {
    const row = document.createElement("tr");
    row.append(
      createCell(user.name),
      createCell(user.email),
      createCell(displayDate(user.created_at)),
      createCell(String(user.request_count))
    );
    body.append(row);
  });
}

async function loadAdminData() {
  showAdminStatus("");
  try {
    const result = await adminApi("/api/admin/overview");
    document.querySelector("#client-count").textContent = String(result.counts.clients);
    document.querySelector("#request-count").textContent = String(result.counts.requests);
    renderRequests(result.requests);
    renderClients(result.users);
  } catch (error) {
    if (error.status === 401) {
      window.location.replace("logowanie.html");
      return;
    }
    if (error.status === 403) {
      window.location.replace("panel-klienta.html");
      return;
    }
    showAdminStatus(error.message, "error");
  }
}

async function loadAssistantLearning() {
  const list = document.querySelector<HTMLElement>("#assistant-learning-list");
  list.textContent = "Ładowanie wpisów…";
  try {
    const result = await adminApi("/api/admin/assistant-learning?status=pending");
    list.replaceChildren();
    if (!result.entries.length) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = "Brak wpisów oczekujących na moderację.";
      list.append(empty);
      return;
    }
    result.entries.forEach((entry) => {
      const item = document.createElement("article");
      item.className = "learning-item";
      const question = document.createElement("h3");
      question.textContent = entry.question_text;
      const answer = document.createElement("p");
      answer.textContent = entry.answer;
      const actions = document.createElement("div");
      actions.className = "learning-actions";
      for (const [status, label, secondary] of [
        ["approved", "Zatwierdź", false],
        ["rejected", "Odrzuć", true]
      ] as const) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = secondary ? "button button-secondary" : "button";
        button.textContent = label;
        button.addEventListener("click", async () => {
          button.disabled = true;
          try {
            await adminApi(`/api/admin/assistant-learning/${entry.id}`, {
              method: "PATCH",
              body: JSON.stringify({ status })
            });
            item.remove();
            showAdminStatus(status === "approved" ? "Odpowiedź została zatwierdzona." : "Odpowiedź została odrzucona.", "success");
          } catch (error) {
            showAdminStatus(error.message, "error");
            button.disabled = false;
          }
        });
        actions.append(button);
      }
      item.append(question, answer, actions);
      list.append(item);
    });
  } catch (error) {
    list.replaceChildren();
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = error.message;
    list.append(empty);
  }
}

async function initializeAdminPanel() {
  try {
    const result = await adminApi("/api/auth/me");
    document.querySelector("#admin-email").textContent = result.user.email;
    if (result.user.role !== "admin") {
      window.location.replace("panel-klienta.html");
      return;
    }
    await Promise.all([loadAdminData(), loadComputerCatalog(), loadAssistantLearning()]);
  } catch (error) {
    if (error.status === 401) {
      window.location.replace("logowanie.html");
      return;
    }
    showAdminStatus(error.message, "error");
  }
}

document.querySelector("#refresh-admin").addEventListener("click", loadAdminData);
document.querySelector("#refresh-catalog").addEventListener("click", loadComputerCatalog);
document.querySelector("#refresh-assistant-learning").addEventListener("click", loadAssistantLearning);
document.querySelector("#logout-button").addEventListener("click", async () => {
  try {
    await adminApi("/api/auth/logout", { method: "POST", body: "{}" });
  } catch (error) {
    showAdminStatus(error.message, "error");
  } finally {
    window.location.replace("logowanie.html");
  }
});

initializeAdminPanel();

export {}
