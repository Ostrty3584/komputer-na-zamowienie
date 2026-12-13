const catalog = {
      cpu: [
        { id: "ryzen-3-4100", name: "AMD Ryzen 3 4100 · 4 rdzenie / 8 wątków", price: 329, socket: "AM4", memory: "DDR4", igpu: false, boxedCooler: true },
        { id: "ryzen-5-5500", name: "AMD Ryzen 5 5500 · 6 rdzeni / 12 wątków", price: 399, socket: "AM4", memory: "DDR4", igpu: false, boxedCooler: true },
        { id: "ryzen-5600g", name: "AMD Ryzen 5 5600G · 6 rdzeni / 12 wątków", price: 499, socket: "AM4", memory: "DDR4", igpu: true, boxedCooler: true },
        { id: "ryzen-5-5600", name: "AMD Ryzen 5 5600 · 6 rdzeni / 12 wątków", price: 549, socket: "AM4", memory: "DDR4", igpu: false, boxedCooler: true },
        { id: "ryzen-7-5700x", name: "AMD Ryzen 7 5700X · 8 rdzeni / 16 wątków", price: 799, socket: "AM4", memory: "DDR4", igpu: false, boxedCooler: false },
        { id: "ryzen-5-7500f", name: "AMD Ryzen 5 7500F · 6 rdzeni / 12 wątków", price: 699, socket: "AM5", memory: "DDR5", igpu: false, boxedCooler: true },
        { id: "ryzen-7600", name: "AMD Ryzen 5 7600 · 6 rdzeni / 12 wątków", price: 899, socket: "AM5", memory: "DDR5", igpu: true, boxedCooler: true },
        { id: "ryzen-7-7800x3d", name: "AMD Ryzen 7 7800X3D · 8 rdzeni / 16 wątków", price: 2099, socket: "AM5", memory: "DDR5", igpu: true, boxedCooler: false },
        { id: "ryzen-9800x3d", name: "AMD Ryzen 7 9800X3D · 8 rdzeni / 16 wątków", price: 2499, socket: "AM5", memory: "DDR5", igpu: true, boxedCooler: false },
        { id: "ryzen-9-9900x", name: "AMD Ryzen 9 9900X · 12 rdzeni / 24 wątki", price: 1999, socket: "AM5", memory: "DDR5", igpu: true, boxedCooler: false },
        { id: "ryzen-9-9950x", name: "AMD Ryzen 9 9950X · 16 rdzeni / 32 wątki", price: 2699, socket: "AM5", memory: "DDR5", igpu: true, boxedCooler: false },
        { id: "intel-i3-12100f", name: "Intel Core i3-12100F · 4 rdzenie / 8 wątków", price: 399, socket: "LGA1700", memory: "DDR4/DDR5", igpu: false, boxedCooler: true },
        { id: "intel-i5-12400f", name: "Intel Core i5-12400F · 6 rdzeni / 12 wątków", price: 549, socket: "LGA1700", memory: "DDR4/DDR5", igpu: false, boxedCooler: true },
        { id: "intel-i5-13400f", name: "Intel Core i5-13400F · 10 rdzeni / 16 wątków", price: 749, socket: "LGA1700", memory: "DDR4/DDR5", igpu: false, boxedCooler: true },
        { id: "intel-i5-14400", name: "Intel Core i5-14400 · 10 rdzeni / 16 wątków", price: 999, socket: "LGA1700", memory: "DDR4/DDR5", igpu: true, boxedCooler: true },
        { id: "intel-i5-14600k", name: "Intel Core i5-14600K · 14 rdzeni / 20 wątków", price: 1599, socket: "LGA1700", memory: "DDR4/DDR5", igpu: true, boxedCooler: false },
        { id: "intel-i7-14700k", name: "Intel Core i7-14700K · 20 rdzeni / 28 wątków", price: 2199, socket: "LGA1700", memory: "DDR4/DDR5", igpu: true, boxedCooler: false },
        { id: "intel-i9-14900k", name: "Intel Core i9-14900K · 24 rdzenie / 32 wątki", price: 2799, socket: "LGA1700", memory: "DDR4/DDR5", igpu: true, boxedCooler: false },
        { id: "intel-ultra-5-245k", name: "Intel Core Ultra 5 245K · 14 rdzeni / 14 wątków", price: 1399, socket: "LGA1851", memory: "DDR5", igpu: true, boxedCooler: false },
        { id: "intel-ultra-7-265k", name: "Intel Core Ultra 7 265K · 20 rdzeni / 20 wątków", price: 2299, socket: "LGA1851", memory: "DDR5", igpu: true, boxedCooler: false },
        { id: "intel-ultra-9-285k", name: "Intel Core Ultra 9 285K · 24 rdzenie / 24 wątki", price: 2999, socket: "LGA1851", memory: "DDR5", igpu: true, boxedCooler: false }
      ],
      motherboard: [
        { id: "asrock-a520m", name: "ASRock A520M-HDV · mATX", price: 349, socket: "AM4", memory: "DDR4", size: "mATX" },
        { id: "gigabyte-b550m", name: "Gigabyte B550M DS3H · mATX", price: 449, socket: "AM4", memory: "DDR4", size: "mATX" },
        { id: "msi-b550-a-pro", name: "MSI B550-A PRO · ATX", price: 649, socket: "AM4", memory: "DDR4", size: "ATX" },
        { id: "asus-b550i", name: "ASUS ROG STRIX B550-I GAMING · Mini-ITX", price: 1099, socket: "AM4", memory: "DDR4", size: "Mini-ITX" },
        { id: "msi-x570s", name: "MSI MAG X570S TOMAHAWK WIFI · ATX", price: 1299, socket: "AM4", memory: "DDR4", size: "ATX" },
        { id: "msi-a620m", name: "MSI PRO A620M-E · mATX", price: 429, socket: "AM5", memory: "DDR5", size: "mATX" },
        { id: "msi-b650m", name: "MSI PRO B650M-P · mATX", price: 599, socket: "AM5", memory: "DDR5", size: "mATX" },
        { id: "msi-b650-tomahawk", name: "MSI MAG B650 TOMAHAWK WIFI · ATX", price: 999, socket: "AM5", memory: "DDR5", size: "ATX" },
        { id: "asrock-b650i", name: "ASRock B650I Lightning WiFi · Mini-ITX", price: 1099, socket: "AM5", memory: "DDR5", size: "Mini-ITX" },
        { id: "msi-b850m", name: "MSI PRO B850M-A WIFI · mATX", price: 899, socket: "AM5", memory: "DDR5", size: "mATX" },
        { id: "msi-x870e", name: "MSI MAG X870E TOMAHAWK WIFI · ATX", price: 1699, socket: "AM5", memory: "DDR5", size: "ATX" },
        { id: "gigabyte-h610m-ddr4", name: "Gigabyte H610M S2H DDR4 · mATX", price: 399, socket: "LGA1700", memory: "DDR4", size: "mATX" },
        { id: "gigabyte-b760m-ddr4", name: "Gigabyte B760M DS3H DDR4 · mATX", price: 599, socket: "LGA1700", memory: "DDR4", size: "mATX" },
        { id: "msi-b760m-ddr5", name: "MSI PRO B760M-A WIFI DDR5 · mATX", price: 749, socket: "LGA1700", memory: "DDR5", size: "mATX" },
        { id: "msi-b760-tomahawk", name: "MSI MAG B760 TOMAHAWK WIFI DDR5 · ATX", price: 1199, socket: "LGA1700", memory: "DDR5", size: "ATX" },
        { id: "msi-z790-ddr5", name: "MSI PRO Z790-A WIFI DDR5 · ATX", price: 1299, socket: "LGA1700", memory: "DDR5", size: "ATX" },
        { id: "asus-z790i", name: "ASUS ROG STRIX Z790-I GAMING WIFI · Mini-ITX", price: 1699, socket: "LGA1700", memory: "DDR5", size: "Mini-ITX" },
        { id: "msi-b860m", name: "MSI PRO B860M-A WIFI · mATX", price: 999, socket: "LGA1851", memory: "DDR5", size: "mATX" },
        { id: "asrock-b860i", name: "ASRock B860I WiFi · Mini-ITX", price: 1299, socket: "LGA1851", memory: "DDR5", size: "Mini-ITX" },
        { id: "msi-z890", name: "MSI Z890 GAMING PLUS WIFI · ATX", price: 1599, socket: "LGA1851", memory: "DDR5", size: "ATX" }
      ],
      graphics: [
        { id: "integrated", name: "Grafika zintegrowana w procesorze", price: 0, minPsu: 0, length: 0 },
        { id: "gt-1030", name: "NVIDIA GeForce GT 1030 · 2 GB", price: 399, minPsu: 300, length: 150 },
        { id: "gtx-1650", name: "NVIDIA GeForce GTX 1650 · 4 GB", price: 799, minPsu: 350, length: 180 },
        { id: "rx-6500-xt", name: "AMD Radeon RX 6500 XT · 4 GB", price: 799, minPsu: 400, length: 200 },
        { id: "intel-arc-a380", name: "Intel Arc A380 · 6 GB", price: 699, minPsu: 450, length: 190 },
        { id: "rtx-3050", name: "NVIDIA GeForce RTX 3050 · 8 GB", price: 999, minPsu: 550, length: 240 },
        { id: "rx-7600", name: "AMD Radeon RX 7600 · 8 GB", price: 1399, minPsu: 550, length: 250 },
        { id: "rtx-4060", name: "NVIDIA GeForce RTX 4060 · 8 GB", price: 1599, minPsu: 550, length: 245 },
        { id: "rx-7600-xt", name: "AMD Radeon RX 7600 XT · 16 GB", price: 1799, minPsu: 600, length: 270 },
        { id: "intel-arc-b570", name: "Intel Arc B570 · 10 GB", price: 1299, minPsu: 550, length: 270 },
        { id: "intel-arc-b580", name: "Intel Arc B580 · 12 GB", price: 1499, minPsu: 600, length: 270 },
        { id: "rtx-5060", name: "NVIDIA GeForce RTX 5060 · 8 GB", price: 1899, minPsu: 550, length: 250 },
        { id: "rx-7700-xt", name: "AMD Radeon RX 7700 XT · 12 GB", price: 2199, minPsu: 700, length: 300 },
        { id: "rx-7800-xt", name: "AMD Radeon RX 7800 XT · 16 GB", price: 2599, minPsu: 750, length: 320 },
        { id: "rtx-5070", name: "NVIDIA GeForce RTX 5070 · 12 GB", price: 2899, minPsu: 650, length: 300 },
        { id: "rtx-5070-ti", name: "NVIDIA GeForce RTX 5070 Ti · 16 GB", price: 3999, minPsu: 750, length: 330 },
        { id: "rx-9070-xt", name: "AMD Radeon RX 9070 XT · 16 GB", price: 3699, minPsu: 750, length: 330 },
        { id: "rtx-5080", name: "NVIDIA GeForce RTX 5080 · 16 GB", price: 5199, minPsu: 850, length: 340 },
        { id: "rtx-5090", name: "NVIDIA GeForce RTX 5090 · 32 GB", price: 11999, minPsu: 1000, length: 360 }
      ],
      memory: [
        { id: "ddr4-8", name: "8 GB DDR4 · 1 × 8 GB · 3200 MHz", price: 99, type: "DDR4" },
        { id: "ddr4-16", name: "16 GB DDR4 · 2 × 8 GB · 3200 MHz", price: 199, type: "DDR4" },
        { id: "ddr4-32", name: "32 GB DDR4 · 2 × 16 GB · 3200 MHz", price: 329, type: "DDR4" },
        { id: "ddr4-64", name: "64 GB DDR4 · 2 × 32 GB · 3200 MHz", price: 699, type: "DDR4" },
        { id: "ddr5-16", name: "16 GB DDR5 · 2 × 8 GB · 5600 MHz", price: 299, type: "DDR5" },
        { id: "ddr5-32", name: "32 GB DDR5 · 2 × 16 GB · 6000 MHz", price: 449, type: "DDR5" },
        { id: "ddr5-64", name: "64 GB DDR5 · 2 × 32 GB · 6000 MHz", price: 899, type: "DDR5" },
        { id: "ddr5-96", name: "96 GB DDR5 · 2 × 48 GB · 6000 MHz", price: 1299, type: "DDR5" },
        { id: "ddr5-128", name: "128 GB DDR5 · 2 × 64 GB · 5600 MHz", price: 1799, type: "DDR5" }
      ],
      cooler: [
        { id: "boxed", name: "Chłodzenie BOX · w zestawie z procesorem", price: 0, sockets: ["AM4", "AM5", "LGA1700", "LGA1851"] },
        { id: "tower-92", name: "Niskie chłodzenie wieżowe · 92 mm", price: 99, sockets: ["AM4", "AM5", "LGA1700", "LGA1851"] },
        { id: "tower-basic", name: "Chłodzenie wieżowe · 120 mm", price: 149, sockets: ["AM4", "AM5", "LGA1700", "LGA1851"] },
        { id: "tower-premium", name: "Wydajne chłodzenie wieżowe · 2 wentylatory", price: 299, sockets: ["AM4", "AM5", "LGA1700", "LGA1851"] },
        { id: "tower-dual-tower", name: "Podwójna wieża · 2 × 120 mm", price: 399, sockets: ["AM4", "AM5", "LGA1700", "LGA1851"] },
        { id: "aio-240", name: "Chłodzenie cieczą AIO · 240 mm", price: 399, sockets: ["AM4", "AM5", "LGA1700", "LGA1851"] },
        { id: "aio-360", name: "Chłodzenie cieczą AIO · 360 mm", price: 599, sockets: ["AM4", "AM5", "LGA1700", "LGA1851"] },
        { id: "aio-420", name: "Chłodzenie cieczą AIO · 420 mm", price: 899, sockets: ["AM4", "AM5", "LGA1700", "LGA1851"] }
      ],
      storage: [
        { id: "sata-480gb", name: "SSD SATA · 480 GB", price: 149 },
        { id: "sata-1tb", name: "SSD SATA · 1 TB", price: 299 },
        { id: "hdd-1tb", name: "HDD · 1 TB", price: 199 },
        { id: "hdd-2tb", name: "HDD · 2 TB", price: 299 },
        { id: "hdd-4tb", name: "HDD · 4 TB", price: 499 },
        { id: "nvme-1tb", name: "SSD NVMe · 1 TB", price: 279 },
        { id: "nvme-2tb", name: "SSD NVMe · 2 TB", price: 499 },
        { id: "nvme-4tb", name: "SSD NVMe · 4 TB", price: 999 },
        { id: "nvme-8tb", name: "SSD NVMe · 8 TB", price: 2199 }
      ],
      extraStorage: [
        { id: "extra-none", name: "Bez dodatkowego dysku", price: 0 },
        { id: "extra-hdd-1tb", name: "HDD · 1 TB", price: 199 },
        { id: "extra-hdd-2tb", name: "HDD · 2 TB", price: 299 },
        { id: "extra-hdd-4tb", name: "HDD · 4 TB", price: 499 },
        { id: "extra-hdd-8tb", name: "HDD · 8 TB", price: 849 },
        { id: "extra-sata-1tb", name: "Dodatkowy SSD SATA · 1 TB", price: 299 },
        { id: "extra-sata-2tb", name: "Dodatkowy SSD SATA · 2 TB", price: 499 },
        { id: "extra-nvme-1tb", name: "Dodatkowy SSD NVMe · 1 TB", price: 279 },
        { id: "extra-nvme-2tb", name: "Dodatkowy SSD NVMe · 2 TB", price: 499 },
        { id: "extra-nvme-4tb", name: "Dodatkowy SSD NVMe · 4 TB", price: 999 }
      ],
      power: [
        { id: "psu-450", name: "450 W · 80 PLUS Bronze", price: 249, wattage: 450 },
        { id: "psu-550", name: "550 W · 80 PLUS Bronze", price: 299, wattage: 550 },
        { id: "psu-650", name: "650 W · 80 PLUS Gold", price: 449, wattage: 650 },
        { id: "psu-750", name: "750 W · 80 PLUS Gold", price: 549, wattage: 750 },
        { id: "psu-850", name: "850 W · 80 PLUS Gold", price: 649, wattage: 850 },
        { id: "psu-1000", name: "1000 W · 80 PLUS Gold", price: 899, wattage: 1000 },
        { id: "psu-1200", name: "1200 W · 80 PLUS Platinum", price: 1299, wattage: 1200 },
        { id: "psu-1600", name: "1600 W · 80 PLUS Platinum", price: 1999, wattage: 1600 }
      ],
      case: [
        { id: "case-mini-itx", name: "Kompaktowa obudowa Mini-ITX · do 280 mm GPU", price: 399, sizes: ["Mini-ITX"], maxGpu: 280 },
        { id: "case-matx", name: "Obudowa mATX · przewiewny front", price: 299, sizes: ["mATX"], maxGpu: 310 },
        { id: "case-matx-glass", name: "Obudowa mATX · przeszklony bok", price: 379, sizes: ["mATX", "Mini-ITX"], maxGpu: 330 },
        { id: "case-atx", name: "Obudowa ATX · przewiewny front", price: 449, sizes: ["mATX", "ATX", "Mini-ITX"], maxGpu: 350 },
        { id: "case-atx-quiet", name: "Obudowa ATX · wyciszana", price: 599, sizes: ["mATX", "ATX", "Mini-ITX"], maxGpu: 360 },
        { id: "case-premium", name: "Obudowa ATX · przestronna, wyciszana", price: 699, sizes: ["mATX", "ATX", "Mini-ITX"], maxGpu: 400 },
        { id: "case-dual-chamber", name: "Obudowa ATX · dwukomorowa, panoramiczna", price: 899, sizes: ["mATX", "ATX", "Mini-ITX"], maxGpu: 420 },
        { id: "case-full-tower", name: "Duża obudowa Full Tower · do 450 mm GPU", price: 1199, sizes: ["mATX", "ATX", "Mini-ITX"], maxGpu: 450 }
      ],
      monitor: [
        { id: "monitor-none", name: "Bez monitora", price: 0 },
        { id: "monitor-22-fhd", name: "22 cale · Full HD · 60 Hz", price: 399 },
        { id: "monitor-24-fhd-75", name: "24 cale · Full HD · IPS · 75 Hz", price: 499 },
        { id: "monitor-fhd", name: "24 cale · Full HD · 144 Hz", price: 599 },
        { id: "monitor-fhd-240", name: "24 cale · Full HD · 240 Hz", price: 999 },
        { id: "monitor-qhd-75", name: "27 cali · 1440p · IPS · 75 Hz", price: 899 },
        { id: "monitor-qhd", name: "27 cali · 1440p · IPS · 165 Hz", price: 1199 },
        { id: "monitor-qhd-240", name: "27 cali · 1440p · IPS · 240 Hz", price: 1799 },
        { id: "monitor-32-qhd", name: "32 cale · 1440p · IPS · 165 Hz", price: 1599 },
        { id: "monitor-4k", name: "32 cale · 4K · IPS · 60 Hz", price: 2299 },
        { id: "monitor-4k-144", name: "32 cale · 4K · IPS · 144 Hz", price: 3499 },
        { id: "monitor-ultrawide", name: "34 cale · ultrawide 3440 × 1440 · 144 Hz", price: 2299 },
        { id: "monitor-superwide", name: "49 cali · super ultrawide · 5120 × 1440 · 144 Hz", price: 4999 }
      ]
    };

    const requiredParts = ["cpu", "motherboard", "graphics", "memory", "cooler", "storage", "power", "case"];
    const labels = {
      cpu: "Procesor",
      motherboard: "Płyta główna",
      graphics: "Grafika",
      memory: "Pamięć RAM",
      cooler: "Chłodzenie",
      storage: "Dysk główny",
      extraStorage: "Dodatkowy dysk",
      power: "Zasilacz",
      case: "Obudowa",
      monitor: "Monitor"
    };
    const productById = Object.create(null);
    Object.keys(catalog).forEach((category) => {
      catalog[category].forEach((product) => { productById[product.id] = product; });
    });

    function money(value) {
      return new Intl.NumberFormat("pl-PL", { style: "currency", currency: "PLN", maximumFractionDigits: 0 }).format(value);
    }

    function populate(selectId, products, placeholder, selectedId) {
      const select = document.querySelector(`#${selectId}`);
      select.replaceChildren();
      const emptyOption = document.createElement("option");
      emptyOption.value = "";
      emptyOption.textContent = placeholder;
      select.append(emptyOption);
      products.forEach((product) => {
        const option = document.createElement("option");
        option.value = product.id;
        option.textContent = `${product.name} — ${money(product.price)}`;
        select.append(option);
      });
      if (selectedId && products.some((product) => product.id === selectedId)) {
        select.value = selectedId;
      } else {
        select.value = "";
      }
      select.disabled = products.length === 0;
    }

    function chosen(selectId) {
      return productById[document.querySelector(`#${selectId}`).value] || null;
    }

    function updatePcPreview() {
      const cpu = chosen("cpu");
      const board = chosen("motherboard");
      const gpu = chosen("graphics");
      const ram = chosen("memory");
      const cooler = chosen("cooler");
      const storage = chosen("storage");
      const extraStorage = chosen("extraStorage");
      const power = chosen("power");
      const pcCase = chosen("case");
      const preview = document.querySelector("#pc-preview");
      const hasDedicatedGpu = Boolean(gpu && gpu.id !== "integrated");
      const hasExtraStorage = Boolean(extraStorage && extraStorage.id !== "extra-none");

      preview.classList.toggle("has-motherboard", Boolean(board));
      preview.classList.toggle("has-cooling", Boolean(cooler));
      preview.classList.toggle("aio-cooling", Boolean(cooler && cooler.id.startsWith("aio-")));
      preview.classList.toggle("has-gpu", hasDedicatedGpu);
      preview.classList.toggle("has-ram", Boolean(ram));
      preview.classList.toggle("single-ram", Boolean(ram && ram.name.includes("1 ×")));
      preview.classList.toggle("large-gpu", Boolean(gpu && gpu.length >= 320));
      preview.classList.toggle("compact-gpu", Boolean(hasDedicatedGpu && gpu.length <= 210));
      preview.classList.toggle("has-storage", Boolean(storage));
      preview.classList.toggle("storage-sata", Boolean(storage && storage.id.startsWith("sata-")));
      preview.classList.toggle("storage-hdd", Boolean(storage && storage.id.startsWith("hdd-")));
      preview.classList.toggle("has-extra-storage", hasExtraStorage);
      preview.classList.toggle("extra-storage-sata", Boolean(hasExtraStorage && extraStorage.id.startsWith("extra-sata-")));
      preview.classList.toggle("extra-storage-nvme", Boolean(hasExtraStorage && extraStorage.id.startsWith("extra-nvme-")));
      preview.classList.toggle("has-power", Boolean(power));
      preview.classList.toggle("compact-case", Boolean(pcCase && pcCase.maxGpu <= 280));
      document.querySelector("#pc-cpu-name").textContent = cpu ? cpu.name : "Wybierz procesor";
      document.querySelector("#pc-board-name").textContent = board ? board.name : "Wybierz płytę główną";
      document.querySelector("#pc-gpu-name").textContent = gpu ? (gpu.id === "integrated" ? "Grafika zintegrowana" : gpu.name) : "Wybierz kartę graficzną";
      document.querySelector("#pc-ram-name").textContent = ram ? ram.name : "Wybierz pamięć RAM";
      document.querySelector("#pc-cooler-name").textContent = cooler ? cooler.name : "Wybierz chłodzenie";
      document.querySelector("#pc-storage-name").textContent = storage ? storage.name : "Wybierz dysk";
      document.querySelector("#pc-extra-storage-name").textContent = extraStorage && extraStorage.id !== "extra-none" ? extraStorage.name : "Brak dodatkowego dysku";
      document.querySelector("#pc-power-name").textContent = power ? power.name : "Wybierz zasilacz";
      document.querySelector("#pc-case-name").textContent = pcCase ? pcCase.name : "Wybierz obudowę";
    }

    function updateProcessorDependencies() {
      const cpu = chosen("cpu");
      populate("motherboard", cpu ? catalog.motherboard.filter((board) => board.socket === cpu.socket) : [], "Najpierw wybierz procesor");
      populate("graphics", cpu ? catalog.graphics.filter((gpu) => gpu.id !== "integrated" || cpu.igpu) : [], "Najpierw wybierz procesor", cpu && cpu.igpu ? "integrated" : "");
      populate("cooler", cpu ? catalog.cooler.filter((cooler) => cooler.sockets.includes(cpu.socket) && (cooler.id !== "boxed" || cpu.boxedCooler)) : [], "Najpierw wybierz procesor", cpu && cpu.boxedCooler ? "boxed" : "");
      populate("memory", [], "Najpierw wybierz płytę główną");
      populate("case", [], "Najpierw wybierz płytę główną");
      document.querySelector("#cpu-hint").textContent = cpu ? `${cpu.socket} · ${cpu.memory}${cpu.igpu ? " · grafika zintegrowana" : ""}` : "";
      document.querySelector("#motherboard-hint").textContent = "";
      document.querySelector("#memory-hint").textContent = "";
      document.querySelector("#cooler-hint").textContent = cpu && cpu.boxedCooler ? "Chłodzenie BOX jest uwzględnione w cenie procesora." : "";
      updateSummary();
    }

    function updateBoardDependencies() {
      const board = chosen("motherboard");
      populate("memory", board ? catalog.memory.filter((memory) => memory.type === board.memory) : [], "Najpierw wybierz płytę główną");
      populate("case", board ? catalog.case.filter((pcCase) => pcCase.sizes.includes(board.size)) : [], "Najpierw wybierz płytę główną");
      document.querySelector("#motherboard-hint").textContent = board ? `${board.socket} · ${board.memory} · format ${board.size}` : "";
      updateSummary();
    }

    function updateSummary() {
      updatePcPreview();
      const cpu = chosen("cpu");
      const board = chosen("motherboard");
      const gpu = chosen("graphics");
      const ram = chosen("memory");
      const cooler = chosen("cooler");
      const drive = chosen("storage");
      const extraDrive = chosen("extraStorage");
      const power = chosen("power");
      const pcCase = chosen("case");
      const monitor = chosen("monitor");
      const windows = document.querySelector("#windows").checked;
      const requiredSelectionCount = requiredParts.filter((part) => chosen(part)).length;
      const warnings = [];

      if (cpu && board && cpu.socket !== board.socket) warnings.push("Procesor nie pasuje do gniazda płyty głównej.");
      if (board && ram && board.memory !== ram.type) warnings.push("Pamięć RAM ma niezgodny typ.");
      if (cpu && cooler && !cooler.sockets.includes(cpu.socket)) warnings.push("Chłodzenie nie pasuje do procesora.");
      if (gpu && gpu.id === "integrated" && cpu && !cpu.igpu) warnings.push("Ten procesor wymaga dedykowanej karty graficznej.");
      if (gpu && gpu.minPsu && power && power.wattage < gpu.minPsu) warnings.push(`Do wybranej karty zalecany jest zasilacz o mocy co najmniej ${gpu.minPsu} W.`);
      if (gpu && gpu.length && pcCase && gpu.length > pcCase.maxGpu) warnings.push("Karta graficzna może nie zmieścić się w wybranej obudowie.");
      if (board && pcCase && !pcCase.sizes.includes(board.size)) warnings.push("Płyta główna nie pasuje do wybranej obudowy.");

      const list = document.querySelector("#summary-list");
      list.replaceChildren();
      const summaryParts = [
        ["cpu", cpu],
        ["motherboard", board],
        ["graphics", gpu],
        ["memory", ram],
        ["cooler", cooler],
        ["storage", drive],
        ["extraStorage", extraDrive && extraDrive.id !== "extra-none" ? extraDrive : null],
        ["power", power],
        ["case", pcCase],
        ["monitor", monitor && monitor.id !== "monitor-none" ? monitor : null]
      ];
      let total = 0;
      summaryParts.forEach(([key, product]) => {
        if (!product) return;
        total += product.price;
        const row = document.createElement("li");
        const label = document.createElement("span");
        const value = document.createElement("strong");
        label.textContent = labels[key];
        value.textContent = product.price ? money(product.price) : "W cenie";
        row.append(label, value);
        list.append(row);
      });

      if (cpu) {
        total += 250;
        const assemblyRow = document.createElement("li");
        const assemblyLabel = document.createElement("span");
        const assemblyPrice = document.createElement("strong");
        assemblyLabel.textContent = "Montaż i testy";
        assemblyPrice.textContent = money(250);
        assemblyRow.append(assemblyLabel, assemblyPrice);
        list.append(assemblyRow);
        if (windows) {
          total += 549;
          const windowsRow = document.createElement("li");
          const windowsLabel = document.createElement("span");
          const windowsPrice = document.createElement("strong");
          windowsLabel.textContent = "Windows 11 Home";
          windowsPrice.textContent = money(549);
          windowsRow.append(windowsLabel, windowsPrice);
          list.append(windowsRow);
        }
      }

      if (!list.children.length) {
        const empty = document.createElement("li");
        empty.className = "summary-empty";
        empty.textContent = "Wybierz podzespoły, aby zbudować zestaw.";
        list.append(empty);
      }

      document.querySelector("#total").textContent = money(total);
      document.querySelector("#progress-bar").style.width = `${requiredSelectionCount / requiredParts.length * 100}%`;
      document.querySelector("#progress-label").textContent = `${requiredSelectionCount} z ${requiredParts.length} wymaganych elementów`;

      const check = document.querySelector("#compatibility");
      check.classList.remove("good", "warning");
      if (warnings.length) {
        check.textContent = warnings.join(" ");
        check.classList.add("warning");
      } else if (requiredSelectionCount === requiredParts.length) {
        check.textContent = "Wstępnie zgodne. Przed zamówieniem potwierdzę dokładną kompatybilność i dostępność.";
        check.classList.add("good");
      } else {
        check.textContent = "Wybierz wymagane części, aby sprawdzić zgodność zestawu.";
      }

      document.querySelector("#send-config").disabled = requiredSelectionCount !== requiredParts.length || warnings.length > 0;
      return { summaryParts, total, windows };
    }

    populate("cpu", catalog.cpu, "Wybierz procesor");
    populate("motherboard", [], "Najpierw wybierz procesor");
    populate("graphics", [], "Najpierw wybierz procesor");
    populate("memory", [], "Najpierw wybierz płytę główną");
    populate("cooler", [], "Najpierw wybierz procesor");
    populate("storage", catalog.storage, "Wybierz dysk główny");
    populate("extraStorage", catalog.extraStorage, "Wybierz dodatkowy dysk", "extra-none");
    populate("power", catalog.power, "Wybierz zasilacz");
    populate("case", [], "Najpierw wybierz płytę główną");
    populate("monitor", catalog.monitor, "Wybierz monitor", "monitor-none");
    updateSummary();

    document.querySelector("#cpu").addEventListener("change", updateProcessorDependencies);
    document.querySelector("#motherboard").addEventListener("change", updateBoardDependencies);
    document.querySelectorAll(".component-card select").forEach((select) => {
      if (select.id !== "cpu" && select.id !== "motherboard") {
        select.addEventListener("change", updateSummary);
      }
    });
    document.querySelector("#windows").addEventListener("change", updateSummary);
    document.querySelector("#pc-light-toggle").addEventListener("click", (event) => {
      const button = event.currentTarget;
      const lightsOn = button.getAttribute("aria-pressed") !== "true";
      button.setAttribute("aria-pressed", String(lightsOn));
      button.textContent = lightsOn ? "◉ Podświetlenie włączone" : "○ Podświetlenie wyłączone";
      document.querySelector("#pc-preview").classList.toggle("lights-off", !lightsOn);
    });

    document.querySelector("#send-config").addEventListener("click", () => {
      const current = updateSummary();
      const lines = ["Proszę o wycenę własnej konfiguracji:"];
      current.summaryParts.forEach(([key, product]) => {
        if (product && !(key === "extraStorage" && product.id === "extra-none") && !(key === "monitor" && product.id === "monitor-none")) {
          lines.push(`${labels[key]}: ${product.name}${product.price ? ` (${money(product.price)})` : " (w cenie)"}`);
        }
      });
      lines.push("Montaż i testy: 250 zł");
      lines.push(current.windows ? "Windows 11 Home: 549 zł" : "Windows 11 Home: nie dodawaj");
      lines.push(`Szacunkowa suma: ${money(current.total)}.`);
      lines.push("Ceny są orientacyjne; proszę o potwierdzenie dostępności i ostatecznej wyceny.");
      const params = new URLSearchParams({ konfiguracja: lines.join("\n") });
      window.location.href = `panel-klienta.html?${params.toString()}`;
    });

    const menuButton = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Otwórz menu" : "Zamknij menu");
      navLinks.classList.toggle("open", !isOpen);
    });
    navLinks.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        navLinks.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Otwórz menu");
      }
    });
