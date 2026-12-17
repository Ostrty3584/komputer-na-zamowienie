const assert = require("node:assert/strict");
const fs = require("node:fs");

const html = fs.readFileSync("konfigurator.html", "utf8");
const source = fs.readFileSync("src/client/konfigurator.ts", "utf8");

for (const budget of ["10000", "20000", "30000", "50000", "100000", "custom"]) {
  assert(html.includes(`value="${budget}"`), `Brakuje opcji budżetu ${budget}`);
}

assert(html.includes('id="graphics2"'), "Brakuje wyboru drugiej karty");
assert(html.includes('id="custom-budget"'), "Brakuje własnego budżetu");
assert(html.includes("Streaming i nagrywanie"), "Brakuje profilu streaming");
assert(html.includes("CAD i 3D"), "Brakuje profilu CAD");
assert(source.includes("dualPcieBoardIds"), "Brakuje mapy płyt z dwoma slotami PCIe");
assert(source.includes("getGpuConnectorCount"), "Brakuje kontroli końcówek PCIe");
assert(source.includes("estimatePower(cpu, gpu, gpu2, ram, power)"), "Brakuje łącznego obciążenia PSU");
assert(source.includes("candidate.total <= budget"), "Dobór nie ogranicza kosztu budżetem");
assert(source.includes("b.total - a.total"), "Dobór nie wybiera najdroższego pasującego zestawu");
assert(source.includes('graphics: "rtx-4060-ti"'), "Brakuje profilu pośredniego dla budżetu około 8000 zł");
assert(source.includes('graphics: "rtx-4070-ti-super"'), "Brakuje profilu pośredniego dla budżetu około 15000 zł");
assert(source.includes('graphics: "rtx-5080"'), "Brakuje profilu wysokiej klasy");
assert(source.includes('budget > 100000'), "Brakuje limitu własnego budżetu");
assert(html.includes('value="8000"'), "Brakuje opcji budżetu do 8000 zł");

const assistantSource = fs.readFileSync("server/assistant.js", "utf8");
const assistantClient = fs.readFileSync("src/client/ai-assistant.ts", "utf8");
const serverSource = fs.readFileSync("server/server.js", "utf8");
assert(assistantSource.includes("assistantReply"), "Brakuje modułu asystenta");
assert(assistantSource.includes("dualGpu"), "Asystent nie obsługuje konfiguracji dual-GPU");
assert(assistantClient.includes("/api/assistant/chat"), "Czat nie jest podłączony do API");
assert(assistantClient.includes("Zastosuj w konfiguratorze"), "Brakuje akcji zastosowania zestawu");
assert(serverSource.includes("pathname === \"/api/assistant/chat\""), "Serwer nie ma endpointu asystenta");
assert(serverSource.includes("pathname === \"/api/assistant/feedback\""), "Brakuje zapisu uczenia asystenta");
assert(assistantClient.includes("Popraw odpowiedź"), "Brakuje przycisku korekty odpowiedzi");
assert(fs.readFileSync("server/database.js", "utf8").includes("findLearnedAssistantAnswer"), "Brakuje odczytu nauczonej odpowiedzi");
assert(assistantClient.includes("localAssistantFallback"), "Brakuje lokalnego trybu awaryjnego endpointu");
assert(serverSource.includes('pathname === "/api/assistant/chat/"'), "Brakuje aliasu endpointu chat");
const knowledge = require("../server/assistant-knowledge").assistantKnowledge;
assert(knowledge.length >= 50, "Baza wiedzy asystenta jest zbyt mała");
const panelHtml = fs.readFileSync("panel-klienta.html", "utf8");
const panelSource = fs.readFileSync("src/client/panel-klienta.ts", "utf8");
const databaseSource = fs.readFileSync("server/database.js", "utf8");
assert(panelHtml.includes('id="service-request-form"'), "Brakuje formularza zwrotu i reklamacji");
assert(panelHtml.includes('name="issue_type"'), "Brakuje rodzaju zgłoszenia serwisowego");
assert(panelHtml.includes('name="order_number"'), "Brakuje numeru zamówienia");
assert(panelSource.includes("issueTypeLabels"), "Brakuje etykiet typów serwisowych");
assert(serverSource.includes("issueTypes"), "Brakuje walidacji typów serwisowych");
assert(databaseSource.includes("issue_type"), "Brakuje pól zwrotów w bazie");
assert(serverSource.includes("/api/admin/assistant-learning"), "Brakuje moderacji wiedzy asystenta");
assert(serverSource.includes("http://127.0.0.1:${port}"), "Brakuje dopuszczalnego Origin dla bieżącego portu");
assert(fs.readFileSync("server/database.js", "utf8").includes('key.length < 2'), "Walidacja krótkiej frazy wiedzy jest zbyt restrykcyjna");
assert(fs.readFileSync("panel-admina.html", "utf8").includes('id="assistant-learning-list"'), "Brakuje panelu moderacji asystenta");
assert(panelHtml.includes('id="service-attachments"'), "Brakuje załączników do reklamacji");
assert(panelSource.includes("readServiceAttachments"), "Brakuje odczytu załączników");
assert(databaseSource.includes("attachments"), "Brakuje przechowywania załączników");
assert(serverSource.includes('/api/health'), "Brakuje endpointu stanu serwera");
assert(knowledge.some((entry) => entry.keywords.includes("dual gpu")), "Brakuje wiedzy o dwóch GPU");
assert(knowledge.some((entry) => entry.keywords.includes("gwarancja")), "Brakuje wiedzy o gwarancji");

console.log("Konfigurator: testy strukturalne zakończone.");
