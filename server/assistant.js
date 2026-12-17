function normalizeText(value) {
  return String(value || "")
    .toLocaleLowerCase("pl")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ł/g, "l");
}

const { assistantKnowledge } = require("./assistant-knowledge");

function findKnowledgeAnswer(message) {
  const text = normalizeText(message);
  const words = new Set(text.split(/[^a-z0-9]+/).filter((word) => word.length >= 3));
  let best = null;
  let bestScore = 0;
  for (const entry of assistantKnowledge) {
    let score = 0;
    for (const keyword of entry.keywords) {
      const normalizedKeyword = normalizeText(keyword);
      if (text.includes(normalizedKeyword)) score += 8;
      const keywordWords = normalizedKeyword.split(/[^a-z0-9]+/).filter((word) => word.length >= 3);
      for (const word of keywordWords) {
        if (words.has(word)) score += 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }
  return bestScore >= 8 ? best.answer : null;
}

function extractBudget(message) {
  const text = normalizeText(message).replace(/\s/g, "");
  const withUnit = text.match(/(\d{3,7})(?:zl|zloty|zlotych)/);
  if (withUnit) {
    const budget = Number.parseInt(withUnit[1], 10);
    return Number.isFinite(budget) && budget >= 1000 && budget <= 100000 ? budget : null;
  }
  const thousand = text.match(/(\d+(?:[,.]\d+)?)tys/);
  if (thousand) {
    const budget = Math.round(Number(thousand[1].replace(",", ".")) * 1000);
    return budget >= 1000 && budget <= 100000 ? budget : null;
  }
  const plainNumber = text.match(/(?:za|budzet|limit|kwota)[^\d]*(\d{4,6})/);
  if (plainNumber) {
    const budget = Number.parseInt(plainNumber[1], 10);
    if (budget >= 1000 && budget <= 100000) return budget;
  }
  return null;
}

function detectPurpose(message) {
  const text = normalizeText(message);
  if (/ai|render|renderowan|blender|grafik|montaz|3d|cad|model/.test(text)) return "ai";
  if (/dual|podwojn|dwie karty|dwie gpu/.test(text)) return "ai";
  if (/praca|nauka|biez|office|biuro|stream/.test(text)) return "work";
  if (/esport|fps|counter|fortnite|league/.test(text)) return "gaming";
  if (/gra|gaming|pc/.test(text)) return "gaming";
  return null;
}

function detectResolution(message) {
  const text = normalizeText(message);
  if (/4k|3840/.test(text)) return "4k";
  if (/1440|2k|qhd/.test(text)) return "1440";
  if (/1080|full hd|fhd/.test(text)) return "1080";
  return null;
}

function detectGameType(message) {
  const text = normalizeText(message);
  if (/esport|fps|counter|cs2|fortnite/.test(text)) return "esports";
  if (/aaa|cyberpunk|red dead|triple/.test(text)) return "triplea";
  if (/simulator|symulator|strategi/.test(text)) return "simulation";
  if (/stream|nagryw/.test(text)) return "streaming";
  if (/vr|wirtualn/.test(text)) return "vr";
  if (/cad|3d/.test(text)) return "cad";
  return "mixed";
}

function recommendMessage({ budget, purpose, resolution, dualGpu }) {
  const purposeName = {
    gaming: "gry",
    work: "pracę i naukę",
    creator: "montaż i grafikę",
    ai: "AI i renderowanie"
  }[purpose] || "uniwersalny zestaw";
  const resolutionName = resolution === "4k" ? "4K" : resolution === "1440" ? "1440p" : "1080p";
  const budgetText = budget ? `${budget.toLocaleString("pl-PL")} zł` : "ustalony przez Ciebie limit";

  if (dualGpu) {
    return `Dwie karty mogą być sensowne głównie dla lokalnego AI, dużych modeli, renderowania i aplikacji wspierających wielokartowość. We współczesnych grach zwykle nie dają dwukrotnie więcej FPS. Przy założeniu ${budgetText} dobiorę pełną obudowę, dwuslotową płytę i zasilacz z zapasem, a następnie pokażę ostrzeżenia o zgodności.`;
  }

  return `Dobiorę konfigurację do ${purposeName}, rozdzielczości ${resolutionName} i budżetu ${budgetText}. Najpierw sprawdzę CPU, GPU i RAM, potem moc zasilacza oraz zgodność obudowy i płyty.`;
}

function assistantReply(message, context = {}) {
  const text = normalizeText(message);
  const budget = extractBudget(text) || Number(context.budget) || null;
  const purpose = detectPurpose(text) || context.purpose || null;
  const resolution = detectResolution(text) || context.resolution || null;
  const dualGpu = /dual|podwojn|dwie karty|dwie gpu|2 gpu|2gpu/.test(text) || Boolean(context.dualGpu);
  const game = detectGameType(text);
  const technicalQuestion = /(psu|zasilacz|moc|end|pcie|plyta|płyta|slot)/.test(text);
  const knowledgeReply = technicalQuestion ? null : findKnowledgeAnswer(text);

  let reply;
  let action = null;

  if (knowledgeReply) {
    reply = knowledgeReply;
  } else if (/cena|koszt|montaz|zlot|dostaw|plat|gwaranc/.test(text)) {
    reply = "Montaż i testy kosztują 250 zł, Windows 11 Home 549 zł, a dostawa zależy od wybranej metody. Ostateczną cenę i dostępność potwierdzamy przed zamówieniem. Mogę też przygotować zestaw pod konkretny budżet.";
  } else if (/zwrot|reklamac/.test(text)) {
    reply = "Szczegóły zwrotów i reklamacji znajdziesz w sekcji regulaminowej. Przy indywidualnym zamówieniu składamy konfigurację po ustaleniach i nie potwierdzamy sprzedaży bez dostępności części.";
  } else if (/psu|zasilacz|moc|end/i.test(text)) {
    reply = "Dobór zasilacza uwzględnia CPU, GPU, RAM i rezerwę roboczą. Przy dwóch kartach sprawdzamy dodatkowo łączną moc, końcówki PCIe oraz dostateczne sloty PCIe na płycie.";
  } else if (/pcie|plyta|płyta|slot/.test(text)) {
    reply = "Nie każda płyta ATX ma dwa pełne wejścia PCIe. W konfiguratorze dwie karty są dostępne tylko, gdy wybrana płyta ma co najmniej dwa wejścia PCIe x16/x8.";
  } else if (/nie wiesz|pomoc|zacz|dobierz|propozyc|zestaw|komputer/.test(text) || budget) {
    reply = recommendMessage({
      budget,
      purpose: purpose || "gaming",
      resolution: resolution || "1080",
      dualGpu
    });
    action = {
      kind: "open_configurator",
      budget: budget || null,
      purpose: purpose || "gaming",
      resolution: resolution || "1080",
      game,
      dualGpu
    };
  } else if (/cześć|czesc|hej|dzien|dobry/.test(text)) {
    reply = "Cześć! Mogę pomóc dobrać komputer. Podaj budżet, np. „6000 zł”, oraz zastosowanie: gry, praca, montaż, AI lub CAD.";
  } else {
    reply = "Opisz główny cel komputera, budżet i rozdzielczość, np. „Chcę grać w 1440p za 8000 zł”. Mogę też zaproponować konfigurację z jedną lub dwoma kartami.";
  }

  return {
    message: reply,
    action,
    extracted: {
      budget,
      purpose,
      resolution,
      game,
      dualGpu
    }
  };
}

module.exports = { assistantReply, extractBudget };
