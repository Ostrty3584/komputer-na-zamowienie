type AssistantAction = {
  kind: "open_configurator";
  budget: number | null;
  purpose: string;
  resolution: string;
  game: string;
  dualGpu: boolean;
};

type AssistantReply = {
  message: string;
  action: AssistantAction | null;
  extracted: {
    budget: number | null;
    purpose: string | null;
    resolution: string | null;
    game: string;
    dualGpu: boolean;
  };
};

const launcher = document.createElement("button");
launcher.type = "button";
launcher.className = "ai-assistant-launcher";
launcher.setAttribute("aria-expanded", "false");
launcher.setAttribute("aria-controls", "ai-assistant-panel");
launcher.innerHTML = '<span class="ai-assistant-launcher-dot" aria-hidden="true"></span><span>Asystent AI</span>';

const panel = document.createElement("aside");
panel.id = "ai-assistant-panel";
panel.className = "ai-assistant-panel";
panel.setAttribute("aria-label", "Asystent dobierania komputera");
panel.hidden = true;

const header = document.createElement("div");
header.className = "ai-assistant-header";
header.innerHTML = `
  <div class="ai-assistant-title">
    <strong>Składane AI</strong>
    <span>Pomoc lokalna · bez konta i API</span>
  </div>
`;
const close = document.createElement("button");
close.type = "button";
close.className = "ai-assistant-close";
close.setAttribute("aria-label", "Zamknij asystenta");
close.textContent = "×";
header.append(close);

const messages = document.createElement("div");
messages.className = "ai-assistant-messages";
messages.setAttribute("role", "log");
messages.setAttribute("aria-live", "polite");

const quick = document.createElement("div");
quick.className = "ai-assistant-quick";
quick.setAttribute("aria-label", "Szybkie pytania");

const quickPrompts = [
  "Zestaw gamingowy 8000 zł",
  "Komputer do pracy za 4000 zł",
  "AI i renderowanie 15000 zł",
  "Dual GPU i 100000 zł"
];

quickPrompts.forEach((prompt) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = prompt;
  button.addEventListener("click", () => sendMessage(prompt));
  quick.append(button);
});

const form = document.createElement("form");
form.className = "ai-assistant-form";
const input = document.createElement("input");
input.name = "message";
input.type = "text";
input.maxLength = 800;
input.autocomplete = "off";
input.placeholder = "Napisz budżet i zastosowanie...";
input.setAttribute("aria-label", "Wiadomość do asystenta");
const submit = document.createElement("button");
submit.type = "submit";
submit.setAttribute("aria-label", "Wyślij wiadomość");
submit.textContent = "→";
form.append(input, submit);

panel.append(header, messages, quick, form);
document.body.append(launcher, panel);

function addMessage(text: string, type: "bot" | "user") {
  const item = document.createElement("div");
  item.className = `ai-assistant-message ${type}`;
  item.textContent = text;
  messages.append(item);
  messages.scrollTop = messages.scrollHeight;
  return item;
}

function openConfigurator(action: AssistantAction) {
  if (window.location.pathname.endsWith("/konfigurator.html") || window.location.pathname === "/konfigurator.html") {
    const budget = document.querySelector<HTMLSelectElement>("#budget-filter");
    const custom = document.querySelector<HTMLInputElement>("#custom-budget");
    const customWrap = document.querySelector<HTMLElement>("#custom-budget-wrap");
    if (budget && action.budget) {
      const preset = [...budget.options].some((option) => option.value === String(action.budget));
      if (preset) budget.value = String(action.budget);
      else {
        budget.value = "custom";
        if (custom) custom.value = String(action.budget);
        if (customWrap) customWrap.hidden = false;
      }
    }
    const purpose = document.querySelector<HTMLSelectElement>("#purpose-filter");
    const resolution = document.querySelector<HTMLSelectElement>("#resolution-filter");
    const game = document.querySelector<HTMLSelectElement>("#game-filter");
    if (purpose) purpose.value = action.purpose;
    if (resolution) resolution.value = action.resolution;
    if (game) game.value = action.game;
    document.querySelector<HTMLButtonElement>("#apply-filter")?.click();
    panel.hidden = true;
    launcher.setAttribute("aria-expanded", "false");
    return;
  }

  const params = new URLSearchParams();
  if (action.budget) params.set("budget", String(action.budget));
  params.set("purpose", action.purpose);
  params.set("resolution", action.resolution);
  params.set("game", action.game);
  if (action.dualGpu) params.set("dual", "1");
  window.location.href = `konfigurator.html?${params.toString()}`;
}

function addAction(action: AssistantAction | null) {
  if (!action) return;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "ai-assistant-action";
  button.textContent = "Zastosuj w konfiguratorze →";
  button.addEventListener("click", () => openConfigurator(action));
  messages.append(button);
  messages.scrollTop = messages.scrollHeight;
}

let lastUserMessage = "";

function localAssistantFallback(message: string) {
  const normalized = message.toLocaleLowerCase("pl");
  const budgetMatch = normalized.match(/(\d{3,7})\s*(?:zł|zl|tys|tysięcy|tysiecy)/);
  let budget: number | null = null;
  if (budgetMatch) {
    const number = Number.parseInt(budgetMatch[1], 10);
    budget = /tys|tysi/.test(normalized.slice(Math.max(0, budgetMatch.index! - 4), (budgetMatch.index! + budgetMatch[0].length)))
      ? number * 1000
      : number;
  }
  if (!budget) {
    const plainMatch = normalized.match(/(?:za|budżet|budzet|limit|kwota)[^\d]*(\d{4,6})/);
    if (plainMatch) budget = Number.parseInt(plainMatch[1], 10);
  }

  let purpose = "gaming";
  let resolution = "1080";
  let game = "mixed";
  let reply = "Opisz główny cel komputera i budżet, np. „Gry w 1440p za 8000 zł”.";

  if (/4k/.test(normalized)) resolution = "4k";
  else if (/1440|qhd|2k/.test(normalized)) resolution = "1440";

  if (/esport|fps|counter|cs2|fortnite/.test(normalized)) game = "esports";
  else if (/aaa|cyberpunk|triple/.test(normalized)) game = "triplea";
  else if (/stream|nagryw/.test(normalized)) game = "streaming";
  else if (/cad|3d|projekt/.test(normalized)) game = "cad";

  if (/praca|nauka|biuro|office/.test(normalized)) purpose = "work";
  if (/montaż|montaz|grafik|render|ai|blender/.test(normalized)) purpose = "ai";

  if (/montaż|montaz/.test(normalized) && /koszt|cena|ile/.test(normalized)) {
    reply = "Montaż i testy kosztują 250 zł. Cena obejmuje złożenie, okablowanie, podstawową konfigurację i test stabilności. Ceny części i Windows doliczamy osobno.";
  } else if (/płat|zaplac|blik|przelew|karta/.test(normalized)) {
    reply = "Możliwe są przelew bankowy, BLIK, karta oraz inne metody uzgodnione przed zamówieniem.";
  } else if (/gwaranc|reklamac|zwrot/.test(normalized)) {
    reply = "Warunki gwarancji i zwrotu potwierdzamy indywidualnie przed zamówieniem. Szczegóły znajdziesz w sekcji „Prywatność, regulamin i zwroty”.";
  } else if (/dostaw|kurier|paczkomat/.test(normalized)) {
    reply = "Dostępny jest odbiór osobisty, paczkomat i kurier. Ostateczny sposób i koszt dostawy potwierdzamy przed zamówieniem.";
  } else if (/zasilacz|psu|moc/.test(normalized)) {
    reply = "Zasilacz dobieramy do łącznego obciążenia CPU, GPU i RAM z około 30% rezerwy. Przy dwóch kartach sprawdzamy dodatkowo końcówki PCIe.";
  } else if (/dwie karty|dual gpu|podwójn|dual-gpu/.test(normalized)) {
    reply = "Dwie karty są sensowne głównie w AI i renderowaniu. Większość gier nie przyspiesza dwukrotnie. W konfiguratorze sprawdzimy dwa wejścia PCIe, obudowę i PSU.";
  } else if (/budżet|budzet|komputer|zestaw|dobierz|pomoc/.test(normalized) || budget) {
    const budgetText = budget ? `${budget.toLocaleString("pl-PL")} zł` : "ustalony przez Ciebie limit";
    reply = `Dobiorę zestaw do zastosowania: ${purpose === "ai" ? "AI i montaż" : purpose === "work" ? "praca i nauka" : "gry"}, rozdzielczości ${resolution === "4k" ? "4K" : resolution === "1440" ? "1440p" : "1080p"} i budżetu ${budgetText}.`;
  }

  return {
    message: reply,
    action: (/budżet|budzet|komputer|zestaw|dobierz|pomoc/.test(normalized) || budget)
      ? { kind: "open_configurator" as const, budget, purpose, resolution, game, dualGpu: /dwie karty|dual gpu|podwójn/.test(normalized) }
      : null,
    extracted: { budget, purpose, resolution, game, dualGpu: /dwie karty|dual gpu|podwójn/.test(normalized) },
    fallback: true
  };
}

async function sendFeedback(question: string, answer: string, helpful: boolean, correctedAnswer?: string) {
  try {
    const response = await fetch("/api/assistant/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify({ question, answer, helpful, correctedAnswer })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Nie udało się zapisać informacji.");
  } catch (error) {
    addMessage(error instanceof Error ? error.message : "Nie udało się zapisać informacji.", "bot");
  }
}

function addFeedback(answer: string) {
  const question = lastUserMessage.trim();
  if (!question) return;
  const controls = document.createElement("div");
  controls.className = "ai-assistant-feedback";

  const helpful = document.createElement("button");
  helpful.type = "button";
  helpful.textContent = "Pomocne";
  helpful.addEventListener("click", async () => {
    await sendFeedback(question, answer, true);
    controls.textContent = "Zapamiętane ✓";
  });

  const correct = document.createElement("button");
  correct.type = "button";
  correct.textContent = "Popraw odpowiedź";
  correct.addEventListener("click", async () => {
    const correctedAnswer = window.prompt("Napisz poprawną odpowiedź dla asystenta:", answer);
    if (!correctedAnswer) return;
    await sendFeedback(question, answer, false, correctedAnswer);
    controls.textContent = "Poprawka zapisana ✓";
  });

  controls.append(helpful, correct);
  messages.append(controls);
  messages.scrollTop = messages.scrollHeight;
}

let context: Record<string, unknown> = {};
try {
  context = JSON.parse(sessionStorage.getItem("skladane-ai-context") || "{}");
} catch {
  context = {};
}

async function sendMessage(message: string) {
  const text = message.trim();
  if (!text) return;
  lastUserMessage = text;
  addMessage(text, "user");
  input.value = "";
  const typing = addMessage("Analizuję potrzebę i dobór części...", "bot");
  typing.classList.add("typing");

  try {
    const response = await fetch("/api/assistant/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify({ message: text, context })
    });
    let result: any;
    const contentType = response.headers.get("content-type") || "";
    if (contentType.includes("application/json")) {
      result = await response.json();
    } else if (!response.ok) {
      throw new Error(`Asystent jest niedostępny (${response.status}). Używam trybu lokalnego.`);
    }
    if (!response.ok || !result) {
      if (response.status === 404 || response.status === 405 || response.status === 403) {
        result = localAssistantFallback(text);
      } else {
        throw new Error(result?.error || "Nie udało się połączyć z asystentem.");
      }
    }
    typing.remove();
    addMessage(result.message, "bot");
    addFeedback(result.message);

    context = {
      budget: result.extracted?.budget || context.budget,
      purpose: result.extracted?.purpose || context.purpose,
      resolution: result.extracted?.resolution || context.resolution,
      dualGpu: result.extracted?.dualGpu || context.dualGpu
    };
    sessionStorage.setItem("skladane-ai-context", JSON.stringify(context));
    addAction(result.action);
  } catch (error) {
    typing.remove();
    const fallback = localAssistantFallback(text);
    addMessage(fallback.message, "bot");
    addAction(fallback.action);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  sendMessage(input.value);
});

launcher.addEventListener("click", () => {
  const opening = panel.hidden;
  panel.hidden = !opening;
  launcher.setAttribute("aria-expanded", String(opening));
  if (opening) input.focus();
});

close.addEventListener("click", () => {
  panel.hidden = true;
  launcher.setAttribute("aria-expanded", "false");
  launcher.focus();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !panel.hidden) {
    panel.hidden = true;
    launcher.setAttribute("aria-expanded", "false");
  }
});

addMessage("Cześć! Jestem lokalnym asystentem dobierania zestawu. Podaj budżet i cel komputera.", "bot");
