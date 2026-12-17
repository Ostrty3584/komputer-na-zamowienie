const catalog = {
      cpu: [
        { id: "ryzen-3-4100", name: "AMD Ryzen 3 4100 · 4 rdzenie / 8 wątków", price: 189, socket: "AM4", memory: "DDR4", igpu: false, boxedCooler: true },
        { id: "ryzen-5-4500", name: "AMD Ryzen 5 4500 BOX · 6 rdzeni / 12 wątków", price: 339, socket: "AM4", memory: "DDR4", igpu: false, boxedCooler: true },
        { id: "ryzen-5-5500", name: "AMD Ryzen 5 5500 · 6 rdzeni / 12 wątków", price: 299, socket: "AM4", memory: "DDR4", igpu: false, boxedCooler: true },
        { id: "ryzen-5-5500f", name: "AMD Ryzen 5 5500F BOX · 6 rdzeni / 12 wątków", price: 419, socket: "AM4", memory: "DDR4", igpu: false, boxedCooler: true },
        { id: "ryzen-5-5500gt", name: "AMD Ryzen 5 5500GT BOX · 6 rdzeni / 12 wątków", price: 849, socket: "AM4", memory: "DDR4", igpu: true, boxedCooler: true },
        { id: "ryzen-5-5600x", name: "AMD Ryzen 5 5600X · 6 rdzeni / 12 wątków", price: 449, socket: "AM4", memory: "DDR4", igpu: false, boxedCooler: true },
        { id: "ryzen-5600g", name: "AMD Ryzen 5 5600G · 6 rdzeni / 12 wątków", price: 499, socket: "AM4", memory: "DDR4", igpu: true, boxedCooler: true },
        { id: "ryzen-7-5700g", name: "AMD Ryzen 7 5700G BOX · 8 rdzeni / 16 wątków", price: 749, socket: "AM4", memory: "DDR4", igpu: true, boxedCooler: true },
        { id: "ryzen-5-5600", name: "AMD Ryzen 5 5600 · 6 rdzeni / 12 wątków", price: 549, socket: "AM4", memory: "DDR4", igpu: false, boxedCooler: true },
        { id: "ryzen-7-5700x", name: "AMD Ryzen 7 5700X · 8 rdzeni / 16 wątków", price: 499, socket: "AM4", memory: "DDR4", igpu: false, boxedCooler: false },
        { id: "ryzen-7-5700x3d", name: "AMD Ryzen 7 5700X3D · 8 rdzeni / 16 wątków", price: 899, socket: "AM4", memory: "DDR4", igpu: false, boxedCooler: false },
        { id: "ryzen-5-7500f", name: "AMD Ryzen 5 7500F · 6 rdzeni / 12 wątków", price: 649, socket: "AM5", memory: "DDR5", igpu: false, boxedCooler: true },
        { id: "ryzen-5-8400f", name: "AMD Ryzen 5 8400F BOX · 6 rdzeni / 12 wątków", price: 599, socket: "AM5", memory: "DDR5", igpu: false, boxedCooler: true },
        { id: "ryzen-5-9600x", name: "AMD Ryzen 5 9600X · 6 rdzeni / 12 wątków", price: 999, socket: "AM5", memory: "DDR5", igpu: true, boxedCooler: true },
        { id: "ryzen-7600", name: "AMD Ryzen 5 7600 · 6 rdzeni / 12 wątków", price: 799, socket: "AM5", memory: "DDR5", igpu: true, boxedCooler: true },
        { id: "ryzen-7-7700", name: "AMD Ryzen 7 7700 BOX · 8 rdzeni / 16 wątków", price: 1329, socket: "AM5", memory: "DDR5", igpu: true, boxedCooler: true },
        { id: "ryzen-7-9700x", name: "AMD Ryzen 7 9700X · 8 rdzeni / 16 wątków", price: 1499, socket: "AM5", memory: "DDR5", igpu: true, boxedCooler: false },
        { id: "ryzen-9-7900", name: "AMD Ryzen 9 7900 · 12 rdzeni / 24 wątki", price: 1599, socket: "AM5", memory: "DDR5", igpu: true, boxedCooler: false },
        { id: "ryzen-7-7800x3d", name: "AMD Ryzen 7 7800X3D · 8 rdzeni / 16 wątków", price: 1499, socket: "AM5", memory: "DDR5", igpu: true, boxedCooler: false },
        { id: "ryzen-9800x3d", name: "AMD Ryzen 7 9800X3D · 8 rdzeni / 16 wątków", price: 2099, socket: "AM5", memory: "DDR5", igpu: true, boxedCooler: false },
        { id: "ryzen-9-9900x", name: "AMD Ryzen 9 9900X · 12 rdzeni / 24 wątki", price: 1799, socket: "AM5", memory: "DDR5", igpu: true, boxedCooler: false },
        { id: "ryzen-9-9950x", name: "AMD Ryzen 9 9950X · 16 rdzeni / 32 wątki", price: 2499, socket: "AM5", memory: "DDR5", igpu: true, boxedCooler: false },
        { id: "ryzen-9-9950x3d", name: "AMD Ryzen 9 9950X3D · 16 rdzeni / 32 wątki", price: 2899, socket: "AM5", memory: "DDR5", igpu: true, boxedCooler: false },
        { id: "intel-i3-12100f", name: "Intel Core i3-12100F · 4 rdzenie / 8 wątków", price: 299, socket: "LGA1700", memory: "DDR4/DDR5", igpu: false, boxedCooler: true },
        { id: "intel-i3-12100", name: "Intel Core i3-12100 · 4 rdzenie / 8 wątków", price: 349, socket: "LGA1700", memory: "DDR4/DDR5", igpu: true, boxedCooler: true },
        { id: "intel-g7400", name: "Intel Pentium Gold G7400 BOX · 2 rdzenie / 4 wątki", price: 399, socket: "LGA1700", memory: "DDR4/DDR5", igpu: true, boxedCooler: true },
        { id: "intel-i3-13100f-tray", name: "Intel Core i3-13100F TRAY · 4 rdzenie / 8 wątków · bez chłodzenia", price: 389, socket: "LGA1700", memory: "DDR4/DDR5", igpu: false, boxedCooler: false },
        { id: "intel-i3-14100f", name: "Intel Core i3-14100F BOX · 4 rdzenie / 8 wątków", price: 449, socket: "LGA1700", memory: "DDR4/DDR5", igpu: false, boxedCooler: true },
        { id: "intel-i3-14100", name: "Intel Core i3-14100 BOX · 4 rdzenie / 8 wątków", price: 599, socket: "LGA1700", memory: "DDR4/DDR5", igpu: true, boxedCooler: true },
        { id: "intel-i5-12400f", name: "Intel Core i5-12400F · 6 rdzeni / 12 wątków", price: 399, socket: "LGA1700", memory: "DDR4/DDR5", igpu: false, boxedCooler: true },
        { id: "intel-i5-12400", name: "Intel Core i5-12400 BOX · 6 rdzeni / 12 wątków", price: 699, socket: "LGA1700", memory: "DDR4/DDR5", igpu: true, boxedCooler: true },
        { id: "intel-i5-13400f", name: "Intel Core i5-13400F · 10 rdzeni / 16 wątków", price: 649, socket: "LGA1700", memory: "DDR4/DDR5", igpu: false, boxedCooler: true },
        { id: "intel-i5-13600k", name: "Intel Core i5-13600K · 14 rdzeni / 20 wątków", price: 1199, socket: "LGA1700", memory: "DDR4/DDR5", igpu: true, boxedCooler: false },
        { id: "intel-i5-14400", name: "Intel Core i5-14400 · 10 rdzeni / 16 wątków", price: 799, socket: "LGA1700", memory: "DDR4/DDR5", igpu: true, boxedCooler: true },
        { id: "intel-i5-14400f", name: "Intel Core i5-14400F BOX · 10 rdzeni / 16 wątków", price: 899, socket: "LGA1700", memory: "DDR4/DDR5", igpu: false, boxedCooler: true },
        { id: "intel-i5-14600k", name: "Intel Core i5-14600K · 14 rdzeni / 20 wątków", price: 1299, socket: "LGA1700", memory: "DDR4/DDR5", igpu: true, boxedCooler: false },
        { id: "intel-i7-14700k", name: "Intel Core i7-14700K · 20 rdzeni / 28 wątków", price: 1699, socket: "LGA1700", memory: "DDR4/DDR5", igpu: true, boxedCooler: false },
        { id: "intel-i9-14900k", name: "Intel Core i9-14900K · 24 rdzenie / 32 wątki", price: 1999, socket: "LGA1700", memory: "DDR4/DDR5", igpu: true, boxedCooler: false },
        { id: "intel-ultra-5-245k", name: "Intel Core Ultra 5 245K · 14 rdzeni / 14 wątków", price: 1399, socket: "LGA1851", memory: "DDR5", igpu: true, boxedCooler: false },
        { id: "intel-ultra-5-245kf", name: "Intel Core Ultra 5 245KF · 14 rdzeni / 14 wątków", price: 1299, socket: "LGA1851", memory: "DDR5", igpu: false, boxedCooler: false },
        { id: "intel-ultra-7-265k", name: "Intel Core Ultra 7 265K · 20 rdzeni / 20 wątków", price: 2299, socket: "LGA1851", memory: "DDR5", igpu: true, boxedCooler: false },
        { id: "intel-ultra-9-285k", name: "Intel Core Ultra 9 285K · 24 rdzenie / 24 wątki", price: 2999, socket: "LGA1851", memory: "DDR5", igpu: true, boxedCooler: false }
      ],
      motherboard: [
        { id: "asrock-a520m", name: "ASRock A520M-HDV · mATX", price: 299, socket: "AM4", memory: "DDR4", size: "mATX" },
        { id: "msi-a520m-a-pro", name: "MSI A520M-A PRO · mATX", price: 279, socket: "AM4", memory: "DDR4", size: "mATX" },
        { id: "asus-prime-a520m-k", name: "ASUS PRIME A520M-K · mATX", price: 299, socket: "AM4", memory: "DDR4", size: "mATX" },
        { id: "gigabyte-a520m-s2hp", name: "Gigabyte A520M S2HP · mATX", price: 329, socket: "AM4", memory: "DDR4", size: "mATX" },
        { id: "gigabyte-b550m", name: "Gigabyte B550M DS3H · mATX", price: 399, socket: "AM4", memory: "DDR4", size: "mATX" },
        { id: "gigabyte-b550m-k", name: "Gigabyte B550M K · mATX", price: 349, socket: "AM4", memory: "DDR4", size: "mATX" },
        { id: "asus-tuf-b550m-wifi", name: "ASUS TUF GAMING B550M-PLUS WIFI II · mATX", price: 589, socket: "AM4", memory: "DDR4", size: "mATX" },
        { id: "msi-b550-a-pro", name: "MSI B550-A PRO · ATX", price: 549, socket: "AM4", memory: "DDR4", size: "ATX" },
        { id: "asus-b550i", name: "ASUS ROG STRIX B550-I GAMING · Mini-ITX", price: 999, socket: "AM4", memory: "DDR4", size: "Mini-ITX" },
        { id: "msi-x570s", name: "MSI MAG X570S TOMAHAWK WIFI · ATX", price: 1199, socket: "AM4", memory: "DDR4", size: "ATX" },
        { id: "msi-a620m", name: "MSI PRO A620M-E · mATX", price: 399, socket: "AM5", memory: "DDR5", size: "mATX" },
        { id: "gigabyte-a620m-h", name: "Gigabyte A620M H · mATX", price: 365, socket: "AM5", memory: "DDR5", size: "mATX" },
        { id: "asrock-a620m-hdv", name: "ASRock A620M-HDV/M.2 · mATX", price: 399, socket: "AM5", memory: "DDR5", size: "mATX" },
        { id: "msi-b650m", name: "MSI PRO B650M-P · mATX", price: 549, socket: "AM5", memory: "DDR5", size: "mATX" },
        { id: "gigabyte-b650m-eagle", name: "Gigabyte B650M EAGLE · mATX", price: 699, socket: "AM5", memory: "DDR5", size: "mATX" },
        { id: "asrock-b650m-pro-rs", name: "ASRock B650M Pro RS DDR5 · mATX", price: 599, socket: "AM5", memory: "DDR5", size: "mATX" },
        { id: "asrock-b650-pro-rs", name: "ASRock B650 Pro RS DDR5 · ATX", price: 659, socket: "AM5", memory: "DDR5", size: "ATX" },
        { id: "asus-prime-b650-plus-wifi", name: "ASUS PRIME B650-PLUS WIFI DDR5 · ATX", price: 709, socket: "AM5", memory: "DDR5", size: "ATX" },
        { id: "gigabyte-b650-eagle", name: "Gigabyte B650 EAGLE DDR5 · ATX", price: 499, socket: "AM5", memory: "DDR5", size: "ATX" },
        { id: "gigabyte-b650-eagle-ax", name: "Gigabyte B650 EAGLE AX DDR5 · ATX", price: 545, socket: "AM5", memory: "DDR5", size: "ATX" },
        { id: "gigabyte-b650e-eagle", name: "Gigabyte B650E EAGLE DDR5 · ATX", price: 623, socket: "AM5", memory: "DDR5", size: "ATX" },
        { id: "msi-b650-gaming-plus", name: "MSI B650 GAMING PLUS WIFI · ATX", price: 799, socket: "AM5", memory: "DDR5", size: "ATX" },
        { id: "msi-b650-tomahawk", name: "MSI MAG B650 TOMAHAWK WIFI · ATX", price: 899, socket: "AM5", memory: "DDR5", size: "ATX" },
        { id: "asus-tuf-b650-wifi", name: "ASUS TUF GAMING B650-PLUS WIFI · ATX", price: 629, socket: "AM5", memory: "DDR5", size: "ATX" },
        { id: "asrock-b650i", name: "ASRock B650I Lightning WiFi · Mini-ITX", price: 999, socket: "AM5", memory: "DDR5", size: "Mini-ITX" },
        { id: "msi-b850m", name: "MSI PRO B850M-A WIFI · mATX", price: 799, socket: "AM5", memory: "DDR5", size: "mATX" },
        { id: "asrock-b850-pro-a", name: "ASRock B850 Pro-A DDR5 · ATX", price: 681, socket: "AM5", memory: "DDR5", size: "ATX" },
        { id: "msi-b850-gaming-plus", name: "MSI B850 GAMING PLUS WIFI · ATX", price: 999, socket: "AM5", memory: "DDR5", size: "ATX" },
        { id: "gigabyte-x670-aorus", name: "Gigabyte X670 AORUS ELITE AX · ATX", price: 1499, socket: "AM5", memory: "DDR5", size: "ATX" },
        { id: "msi-x870e", name: "MSI MAG X870E TOMAHAWK WIFI · ATX", price: 1499, socket: "AM5", memory: "DDR5", size: "ATX" },
        { id: "gigabyte-h610m-ddr4", name: "Gigabyte H610M S2H DDR4 · mATX", price: 349, socket: "LGA1700", memory: "DDR4", size: "mATX" },
        { id: "asrock-h610m-hdv-ddr4", name: "ASRock H610M-HDV/M.2 R2.0 DDR4 · mATX", price: 326, socket: "LGA1700", memory: "DDR4", size: "mATX" },
        { id: "asus-h610m-k-ddr4", name: "ASUS PRIME H610M-K D4 · mATX", price: 369, socket: "LGA1700", memory: "DDR4", size: "mATX" },
        { id: "msi-pro-h610m-e-ddr4", name: "MSI PRO H610M-E DDR4 · mATX", price: 286, socket: "LGA1700", memory: "DDR4", size: "mATX" },
        { id: "msi-pro-h610m-e-ddr5", name: "MSI PRO H610M-E DDR5 · mATX", price: 199, socket: "LGA1700", memory: "DDR5", size: "mATX" },
        { id: "gigabyte-h610m-h-v3-ddr4", name: "Gigabyte H610M H V3 DDR4 · mATX", price: 317, socket: "LGA1700", memory: "DDR4", size: "mATX" },
        { id: "asus-prime-b760m-r-d4", name: "ASUS PRIME B760M-R D4 · mATX", price: 455, socket: "LGA1700", memory: "DDR4", size: "mATX" },
        { id: "gigabyte-b760m-ddr4", name: "Gigabyte B760M DS3H DDR4 · mATX", price: 549, socket: "LGA1700", memory: "DDR4", size: "mATX" },
        { id: "gigabyte-b760m-ddr5", name: "Gigabyte B760M DS3H DDR5 · mATX", price: 599, socket: "LGA1700", memory: "DDR5", size: "mATX" },
        { id: "msi-b760m-ddr5", name: "MSI PRO B760M-A WIFI DDR5 · mATX", price: 699, socket: "LGA1700", memory: "DDR5", size: "mATX" },
        { id: "msi-pro-b760m-p-ddr5", name: "MSI PRO B760M-P DDR5 · mATX", price: 449, socket: "LGA1700", memory: "DDR5", size: "mATX" },
        { id: "asus-prime-b760-plus-d4", name: "ASUS PRIME B760-PLUS D4 · ATX", price: 519, socket: "LGA1700", memory: "DDR4", size: "ATX" },
        { id: "asus-prime-b760-plus-ddr5", name: "ASUS PRIME B760-PLUS DDR5 · ATX", price: 399, socket: "LGA1700", memory: "DDR5", size: "ATX" },
        { id: "gigabyte-b760-ds3h-ddr4", name: "Gigabyte B760 DS3H DDR4 · ATX", price: 479, socket: "LGA1700", memory: "DDR4", size: "ATX" },
        { id: "gigabyte-b760-ds3h-ddr5", name: "Gigabyte B760 DS3H DDR5 · ATX", price: 450, socket: "LGA1700", memory: "DDR5", size: "ATX" },
        { id: "msi-pro-b760-p-wifi-ddr4", name: "MSI PRO B760-P WIFI DDR4 · ATX", price: 699, socket: "LGA1700", memory: "DDR4", size: "ATX" },
        { id: "msi-pro-b760-p-ii", name: "MSI PRO B760-P II DDR5 · ATX", price: 359, socket: "LGA1700", memory: "DDR5", size: "ATX" },
        { id: "asrock-b760-pro-rs", name: "ASRock B760 Pro RS DDR5 · ATX", price: 459, socket: "LGA1700", memory: "DDR5", size: "ATX" },
        { id: "msi-b760-tomahawk", name: "MSI MAG B760 TOMAHAWK WIFI DDR5 · ATX", price: 1099, socket: "LGA1700", memory: "DDR5", size: "ATX" },
        { id: "msi-z790-ddr5", name: "MSI PRO Z790-A WIFI DDR5 · ATX", price: 1199, socket: "LGA1700", memory: "DDR5", size: "ATX" },
        { id: "msi-pro-z790-p-wifi", name: "MSI PRO Z790-P WIFI DDR5 · ATX", price: 739, socket: "LGA1700", memory: "DDR5", size: "ATX" },
        { id: "asus-prime-z790-p", name: "ASUS PRIME Z790-P DDR5 · ATX", price: 805, socket: "LGA1700", memory: "DDR5", size: "ATX" },
        { id: "asrock-z790-pro-rs", name: "ASRock Z790 Pro RS DDR5 · ATX", price: 1095, socket: "LGA1700", memory: "DDR5", size: "ATX" },
        { id: "asus-z790i", name: "ASUS ROG STRIX Z790-I GAMING WIFI · Mini-ITX", price: 1499, socket: "LGA1700", memory: "DDR5", size: "Mini-ITX" },
        { id: "asus-prime-h810m-e-csm", name: "ASUS PRIME H810M-E-CSM DDR5 · mATX", price: 349, socket: "LGA1851", memory: "DDR5", size: "mATX" },
        { id: "gigabyte-h810m-s2h", name: "Gigabyte H810M S2H DDR5 · mATX", price: 446, socket: "LGA1851", memory: "DDR5", size: "mATX" },
        { id: "msi-b860m", name: "MSI PRO B860M-A WIFI · mATX", price: 899, socket: "LGA1851", memory: "DDR5", size: "mATX" },
        { id: "asus-prime-b860m-a-wifi", name: "ASUS PRIME B860M-A WIFI DDR5 · mATX", price: 779, socket: "LGA1851", memory: "DDR5", size: "mATX" },
        { id: "asrock-b860-pro-a", name: "ASRock B860 Pro-A DDR5 · ATX", price: 553, socket: "LGA1851", memory: "DDR5", size: "ATX" },
        { id: "asrock-b860-pro-a-wifi", name: "ASRock B860 PRO-A WIFI DDR5 · ATX", price: 668, socket: "LGA1851", memory: "DDR5", size: "ATX" },
        { id: "asrock-b860-pro-rs", name: "ASRock B860 Pro RS DDR5 · ATX", price: 653, socket: "LGA1851", memory: "DDR5", size: "ATX" },
        { id: "gigabyte-b860-ds3h", name: "Gigabyte B860 DS3H DDR5 · ATX", price: 654, socket: "LGA1851", memory: "DDR5", size: "ATX" },
        { id: "gigabyte-b860-ds3h-wifi6e", name: "Gigabyte B860 DS3H WIFI6E DDR5 · ATX", price: 747, socket: "LGA1851", memory: "DDR5", size: "ATX" },
        { id: "gigabyte-b860-eagle-wifi6e", name: "Gigabyte B860 EAGLE WIFI6E DDR5 · ATX", price: 776, socket: "LGA1851", memory: "DDR5", size: "ATX" },
        { id: "msi-pro-b860-p-wifi", name: "MSI PRO B860-P WIFI DDR5 · ATX", price: 739, socket: "LGA1851", memory: "DDR5", size: "ATX" },
        { id: "asrock-b860i", name: "ASRock B860I WiFi · Mini-ITX", price: 1199, socket: "LGA1851", memory: "DDR5", size: "Mini-ITX" },
        { id: "asus-prime-z890-p", name: "ASUS PRIME Z890-P DDR5 · ATX", price: 1150, socket: "LGA1851", memory: "DDR5", size: "ATX" },
        { id: "msi-z890", name: "MSI Z890 GAMING PLUS WIFI · ATX", price: 1499, socket: "LGA1851", memory: "DDR5", size: "ATX" }
      ],
      graphics: [
        { id: "integrated", name: "Grafika zintegrowana w procesorze", price: 0, minPsu: 0, length: 0 },
        { id: "gt-1030", name: "NVIDIA GeForce GT 1030 · 2 GB", price: 329, minPsu: 300, length: 150 },
        { id: "gtx-1650", name: "NVIDIA GeForce GTX 1650 · 4 GB", price: 699, minPsu: 350, length: 180 },
        { id: "gtx-1660-super", name: "NVIDIA GeForce GTX 1660 SUPER · 6 GB", price: 899, minPsu: 450, length: 210 },
        { id: "rx-6500-xt", name: "AMD Radeon RX 6500 XT · 4 GB", price: 599, minPsu: 400, length: 200 },
        { id: "rx-6600", name: "AMD Radeon RX 6600 · 8 GB", price: 899, minPsu: 500, length: 240 },
        { id: "intel-arc-a380", name: "Intel Arc A380 · 6 GB", price: 499, minPsu: 450, length: 190 },
        { id: "rtx-3050", name: "NVIDIA GeForce RTX 3050 · 8 GB", price: 999, minPsu: 550, length: 240 },
        { id: "rtx-3060-12gb", name: "NVIDIA GeForce RTX 3060 · 12 GB", price: 2079, minPsu: 550, length: 242 },
        { id: "rx-7600", name: "AMD Radeon RX 7600 · 8 GB", price: 1399, minPsu: 550, length: 250 },
        { id: "rtx-4060", name: "NVIDIA GeForce RTX 4060 · 8 GB", price: 1499, minPsu: 550, length: 245 },
        { id: "rtx-4060-ti", name: "NVIDIA GeForce RTX 4060 Ti · 8 GB", price: 1799, minPsu: 650, length: 260 },
        { id: "rx-7600-xt", name: "AMD Radeon RX 7600 XT · 16 GB", price: 1699, minPsu: 600, length: 270 },
        { id: "intel-arc-b570", name: "Intel Arc B570 · 10 GB", price: 1299, minPsu: 550, length: 270 },
        { id: "intel-arc-b580", name: "Intel Arc B580 · 12 GB", price: 1499, minPsu: 600, length: 270 },
        { id: "rtx-5060", name: "NVIDIA GeForce RTX 5060 · 8 GB", price: 1799, minPsu: 550, length: 250 },
        { id: "rtx-5060-ti-16gb", name: "NVIDIA GeForce RTX 5060 Ti · 16 GB", price: 3650, minPsu: 600, length: 220 },
        { id: "rx-7700-xt", name: "AMD Radeon RX 7700 XT · 12 GB", price: 1999, minPsu: 700, length: 300 },
        { id: "rx-7800-xt", name: "AMD Radeon RX 7800 XT · 16 GB", price: 2299, minPsu: 750, length: 320 },
        { id: "rx-7900-gre", name: "AMD Radeon RX 7900 GRE · 16 GB", price: 2699, minPsu: 750, length: 330 },
        { id: "rx-9060-xt", name: "AMD Radeon RX 9060 XT · 16 GB", price: 2299, minPsu: 650, length: 300 },
        { id: "rx-9060-xt-8gb", name: "AMD Radeon RX 9060 XT · 8 GB", price: 2499, minPsu: 550, length: 200 },
        { id: "rx-9070", name: "AMD Radeon RX 9070 · 16 GB", price: 3499, minPsu: 650, length: 300 },
        { id: "rtx-5070", name: "NVIDIA GeForce RTX 5070 · 12 GB", price: 2799, minPsu: 650, length: 300 },
        { id: "rtx-5070-ti", name: "NVIDIA GeForce RTX 5070 Ti · 16 GB", price: 3999, minPsu: 750, length: 330 },
        { id: "rtx-4070-ti-super", name: "NVIDIA GeForce RTX 4070 Ti SUPER · 16 GB", price: 4499, minPsu: 700, length: 335 },
        { id: "rx-9070-xt", name: "AMD Radeon RX 9070 XT · 16 GB", price: 3999, minPsu: 750, length: 330 },
        { id: "rtx-5080", name: "NVIDIA GeForce RTX 5080 · 16 GB", price: 5499, minPsu: 850, length: 340 },
        { id: "rtx-5090", name: "NVIDIA GeForce RTX 5090 · 32 GB", price: 9999, minPsu: 1000, length: 360 }
      ],
      memory: [
        { id: "ddr4-8", name: "8 GB DDR4 · 1 × 8 GB · 3200 MHz", price: 149, type: "DDR4" },
        { id: "ddr4-16", name: "16 GB DDR4 · 2 × 8 GB · 3200 MHz", price: 249, type: "DDR4" },
        { id: "ddr4-16-single", name: "16 GB DDR4 · 1 × 16 GB · 3200 MHz", price: 619, type: "DDR4" },
        { id: "ddr4-16-3600", name: "16 GB DDR4 · 2 × 8 GB · 3600 MHz", price: 799, type: "DDR4" },
        { id: "ddr4-32", name: "32 GB DDR4 · 2 × 16 GB · 3200 MHz", price: 399, type: "DDR4" },
        { id: "ddr4-64", name: "64 GB DDR4 · 2 × 32 GB · 3200 MHz", price: 799, type: "DDR4" },
        { id: "ddr4-32-3600", name: "32 GB DDR4 · 2 × 16 GB · 3600 MHz", price: 449, type: "DDR4" },
        { id: "ddr5-24", name: "24 GB DDR5 · 2 × 12 GB · 6000 MHz", price: 429, type: "DDR5" },
        { id: "ddr5-16", name: "16 GB DDR5 · 2 × 8 GB · 5600 MHz", price: 349, type: "DDR5" },
        { id: "ddr5-32", name: "32 GB DDR5 · 2 × 16 GB · 6000 MHz", price: 499, type: "DDR5" },
        { id: "ddr5-32-5600", name: "32 GB DDR5 · 2 × 16 GB · 5600 MHz", price: 2399, type: "DDR5" },
        { id: "ddr5-48-6000", name: "48 GB DDR5 · 2 × 24 GB · 6000 MHz", price: 3999, type: "DDR5" },
        { id: "ddr5-64", name: "64 GB DDR5 · 2 × 32 GB · 6000 MHz", price: 999, type: "DDR5" },
        { id: "ddr5-96", name: "96 GB DDR5 · 2 × 48 GB · 6000 MHz", price: 1499, type: "DDR5" },
        { id: "ddr5-128", name: "128 GB DDR5 · 2 × 64 GB · 5600 MHz", price: 2299, type: "DDR5" },
        { id: "ddr5-kingston-fury-8-5600", name: "8 GB DDR5 · 1 × 8 GB · 5600 MHz CL40 · Kingston FURY Beast (KF556C40BB-8)", price: 839, type: "DDR5" },
        { id: "ddr5-kingston-fury-16-5600", name: "16 GB DDR5 · 1 × 16 GB · 5600 MHz CL40 · Kingston FURY Beast (KF556C40BB-16)", price: 1429, type: "DDR5" },
        { id: "ddr5-kingston-fury-16-kit-5200", name: "16 GB DDR5 · 2 × 8 GB · 5200 MHz CL40 · Kingston FURY Beast (KF552C40BBK2-16)", price: 1515, type: "DDR5" },
        { id: "ddr5-goodram-irdm-32-6000", name: "32 GB DDR5 · 2 × 16 GB · 6000 MHz CL30 · GOODRAM IRDM RGB (IRG-60D5L30S/32GDC)", price: 2449, type: "DDR5" },
        { id: "ddr5-kingston-fury-32-6000", name: "32 GB DDR5 · 2 × 16 GB · 6000 MHz CL36 · Kingston FURY Beast EXPO (KF560C36BBE2K2-32)", price: 2904, type: "DDR5" },
        { id: "ddr5-corsair-vengeance-32-6000", name: "32 GB DDR5 · 2 × 16 GB · 6000 MHz CL36 · Corsair Vengeance RGB White (CMH32GX5M2E6000Z36W)", price: 3059, type: "DDR5" },
        { id: "ddr5-crucial-pro-32-5600", name: "32 GB DDR5 · 2 × 16 GB · 5600 MHz CL46 · Crucial Pro (CP2K16G56C46U5)", price: 3186, type: "DDR5" },
        { id: "ddr5-crucial-32-5600", name: "32 GB DDR5 · 1 × 32 GB · 5600 MHz CL46 · Crucial (CT32G56C46U5)", price: 3278, type: "DDR5" },
        { id: "ddr5-crucial-64-5600", name: "64 GB DDR5 · 2 × 32 GB · 5600 MHz CL46 · Crucial (CT2K32G56C46U5)", price: 6221, type: "DDR5" }
      ],
      cooler: [
        { id: "boxed", name: "Chłodzenie BOX · w zestawie z procesorem", price: 0, sockets: ["AM4", "AM5", "LGA1700", "LGA1851"] },
        { id: "tower-92", name: "Niskie chłodzenie wieżowe · 92 mm", price: 129, sockets: ["AM4", "AM5", "LGA1700", "LGA1851"] },
        { id: "low-profile-120", name: "Chłodzenie niskoprofilowe · wentylator 120 mm", price: 229, sockets: ["AM4", "AM5", "LGA1700", "LGA1851"] },
        { id: "tower-basic", name: "Chłodzenie wieżowe · 120 mm", price: 179, sockets: ["AM4", "AM5", "LGA1700", "LGA1851"] },
        { id: "tower-140", name: "Chłodzenie wieżowe · wentylator 140 mm", price: 299, sockets: ["AM4", "AM5", "LGA1700", "LGA1851"] },
        { id: "tower-premium", name: "Wydajne chłodzenie wieżowe · 2 wentylatory", price: 349, sockets: ["AM4", "AM5", "LGA1700", "LGA1851"] },
        { id: "tower-dual-tower", name: "Podwójna wieża · 2 × 120 mm", price: 449, sockets: ["AM4", "AM5", "LGA1700", "LGA1851"] },
        { id: "aio-240", name: "Chłodzenie cieczą AIO · 240 mm", price: 499, sockets: ["AM4", "AM5", "LGA1700", "LGA1851"] },
        { id: "aio-280", name: "Chłodzenie cieczą AIO · 280 mm", price: 599, sockets: ["AM4", "AM5", "LGA1700", "LGA1851"] },
        { id: "aio-360", name: "Chłodzenie cieczą AIO · 360 mm", price: 699, sockets: ["AM4", "AM5", "LGA1700", "LGA1851"] },
        { id: "aio-420", name: "Chłodzenie cieczą AIO · 420 mm", price: 999, sockets: ["AM4", "AM5", "LGA1700", "LGA1851"] }
      ],
      storage: [
        { id: "sata-480gb", name: "SSD SATA · 480 GB", price: 129 },
        { id: "sata-512gb", name: "SSD SATA · 512 GB", price: 169 },
        { id: "sata-1tb", name: "SSD SATA · 1 TB", price: 249 },
        { id: "sata-2tb", name: "SSD SATA · 2 TB", price: 449 },
        { id: "sata-4tb", name: "SSD SATA · 4 TB", price: 1799 },
        { id: "hdd-1tb", name: "HDD · 1 TB", price: 189 },
        { id: "hdd-2tb", name: "HDD · 2 TB", price: 279 },
        { id: "hdd-4tb", name: "HDD · 4 TB", price: 429 },
        { id: "hdd-8tb", name: "HDD · 8 TB", price: 899 },
        { id: "nvme-1tb", name: "SSD NVMe · 1 TB", price: 349 },
        { id: "nvme-500gb-gen4", name: "SSD NVMe Gen4 · 500 GB", price: 229 },
        { id: "nvme-1tb-gen4", name: "SSD NVMe Gen4 · 1 TB", price: 399 },
        { id: "nvme-2tb", name: "SSD NVMe · 2 TB", price: 599 },
        { id: "nvme-2tb-gen4", name: "SSD NVMe Gen4 · 2 TB", price: 699 },
        { id: "nvme-1tb-gen5", name: "SSD NVMe Gen5 · 1 TB", price: 999 },
        { id: "nvme-2tb-gen5", name: "SSD NVMe Gen5 · 2 TB", price: 1699 },
        { id: "nvme-4tb", name: "SSD NVMe · 4 TB", price: 1199 },
        { id: "nvme-8tb", name: "SSD NVMe · 8 TB", price: 2499 }
      ],
      extraStorage: [
        { id: "extra-none", name: "Bez dodatkowego dysku", price: 0 },
        { id: "extra-hdd-1tb", name: "HDD · 1 TB", price: 189 },
        { id: "extra-hdd-2tb", name: "HDD · 2 TB", price: 279 },
        { id: "extra-hdd-4tb", name: "HDD · 4 TB", price: 429 },
        { id: "extra-hdd-8tb", name: "HDD · 8 TB", price: 899 },
        { id: "extra-sata-1tb", name: "Dodatkowy SSD SATA · 1 TB", price: 249 },
        { id: "extra-sata-2tb", name: "Dodatkowy SSD SATA · 2 TB", price: 449 },
        { id: "extra-sata-4tb", name: "Dodatkowy SSD SATA · 4 TB", price: 1799 },
        { id: "extra-nvme-1tb", name: "Dodatkowy SSD NVMe · 1 TB", price: 349 },
        { id: "extra-nvme-1tb-gen4", name: "Dodatkowy SSD NVMe Gen4 · 1 TB", price: 399 },
        { id: "extra-nvme-2tb", name: "Dodatkowy SSD NVMe · 2 TB", price: 599 },
        { id: "extra-nvme-2tb-gen4", name: "Dodatkowy SSD NVMe Gen4 · 2 TB", price: 699 },
        { id: "extra-nvme-1tb-gen5", name: "Dodatkowy SSD NVMe Gen5 · 1 TB", price: 999 },
        { id: "extra-nvme-2tb-gen5", name: "Dodatkowy SSD NVMe Gen5 · 2 TB", price: 1699 },
        { id: "extra-nvme-8tb", name: "Dodatkowy SSD NVMe · 8 TB", price: 2499 },
        { id: "extra-nvme-4tb", name: "Dodatkowy SSD NVMe · 4 TB", price: 1199 }
      ],
      power: [
        { id: "psu-400", name: "400 W · 80 PLUS", price: 229, wattage: 400 },
        { id: "psu-450", name: "450 W · 80 PLUS Bronze", price: 279, wattage: 450 },
        { id: "psu-500", name: "500 W · 80 PLUS Bronze", price: 299, wattage: 500 },
        { id: "psu-550", name: "550 W · 80 PLUS Bronze", price: 349, wattage: 550 },
        { id: "psu-650-bronze", name: "650 W · 80 PLUS Bronze", price: 399, wattage: 650 },
        { id: "psu-650", name: "650 W · 80 PLUS Gold", price: 499, wattage: 650 },
        { id: "psu-750-bronze", name: "750 W · 80 PLUS Bronze", price: 499, wattage: 750 },
        { id: "psu-750", name: "750 W · 80 PLUS Gold", price: 599, wattage: 750 },
        { id: "psu-750-modular", name: "750 W · 80 PLUS Gold · modularny", price: 699, wattage: 750 },
        { id: "psu-800", name: "800 W · 80 PLUS Gold", price: 649, wattage: 800 },
        { id: "psu-850", name: "850 W · 80 PLUS Gold", price: 699, wattage: 850 },
        { id: "psu-1000", name: "1000 W · 80 PLUS Gold", price: 999, wattage: 1000 },
        { id: "psu-1000-platinum", name: "1000 W · 80 PLUS Platinum · modularny", price: 1299, wattage: 1000 },
        { id: "psu-1200", name: "1200 W · 80 PLUS Platinum", price: 1399, wattage: 1200 },
        { id: "psu-1600", name: "1600 W · 80 PLUS Platinum", price: 2199, wattage: 1600 }
      ],
      case: [
        { id: "case-mini-itx", name: "Kompaktowa obudowa Mini-ITX · do 280 mm GPU", price: 449, sizes: ["Mini-ITX"], maxGpu: 280 },
        { id: "case-mini-itx-premium", name: "Elegancka obudowa Mini-ITX · do 320 mm GPU", price: 649, sizes: ["Mini-ITX"], maxGpu: 320 },
        { id: "case-mini-itx-mesh", name: "Obudowa Mini-ITX · siatkowany panel · do 300 mm GPU", price: 599, sizes: ["Mini-ITX"], maxGpu: 300 },
        { id: "case-matx", name: "Obudowa mATX · przewiewny front", price: 349, sizes: ["mATX"], maxGpu: 310 },
        { id: "case-matx-glass", name: "Obudowa mATX · przeszklony bok", price: 429, sizes: ["mATX", "Mini-ITX"], maxGpu: 330 },
        { id: "case-matx-white", name: "Obudowa mATX · biała · do 320 mm GPU", price: 449, sizes: ["mATX", "Mini-ITX"], maxGpu: 320 },
        { id: "case-atx", name: "Obudowa ATX · przewiewny front", price: 499, sizes: ["mATX", "ATX", "Mini-ITX"], maxGpu: 350 },
        { id: "case-atx-airflow", name: "Obudowa ATX · maksymalny przepływ powietrza", price: 549, sizes: ["mATX", "ATX", "Mini-ITX"], maxGpu: 390 },
        { id: "case-atx-white", name: "Obudowa ATX · biała · do 370 mm GPU", price: 599, sizes: ["mATX", "ATX", "Mini-ITX"], maxGpu: 370 },
        { id: "case-atx-mesh-rgb", name: "Obudowa ATX · front mesh i wentylatory RGB · do 380 mm GPU", price: 699, sizes: ["mATX", "ATX", "Mini-ITX"], maxGpu: 380 },
        { id: "case-atx-quiet", name: "Obudowa ATX · wyciszana", price: 649, sizes: ["mATX", "ATX", "Mini-ITX"], maxGpu: 360 },
        { id: "case-premium", name: "Obudowa ATX · przestronna, wyciszana", price: 799, sizes: ["mATX", "ATX", "Mini-ITX"], maxGpu: 400 },
        { id: "case-dual-chamber", name: "Obudowa ATX · dwukomorowa, panoramiczna", price: 999, sizes: ["mATX", "ATX", "Mini-ITX"], maxGpu: 420 },
        { id: "case-full-tower", name: "Duża obudowa Full Tower · do 450 mm GPU", price: 1299, sizes: ["mATX", "ATX", "Mini-ITX"], maxGpu: 450 }
      ],
      monitor: [
        { id: "monitor-none", name: "Bez monitora", price: 0 },
        { id: "monitor-22-fhd", name: "22 cale · Full HD · 60 Hz", price: 449 },
        { id: "monitor-24-fhd-75", name: "24 cale · Full HD · IPS · 75 Hz", price: 549 },
        { id: "monitor-24-fhd-100", name: "24 cale · Full HD · IPS · 100 Hz", price: 599 },
        { id: "monitor-fhd", name: "24 cale · Full HD · 144 Hz", price: 699 },
        { id: "monitor-fhd-240", name: "24 cale · Full HD · 240 Hz", price: 1199 },
        { id: "monitor-25-fhd-360", name: "25 cali · Full HD · 360 Hz", price: 2499 },
        { id: "monitor-qhd-75", name: "27 cali · 1440p · IPS · 75 Hz", price: 999 },
        { id: "monitor-qhd", name: "27 cali · 1440p · IPS · 165 Hz", price: 1399 },
        { id: "monitor-qhd-180", name: "27 cali · 1440p · IPS · 180 Hz", price: 1499 },
        { id: "monitor-qhd-240", name: "27 cali · 1440p · IPS · 240 Hz", price: 1999 },
        { id: "monitor-32-qhd", name: "32 cale · 1440p · IPS · 165 Hz", price: 1799 },
        { id: "monitor-27-4k-60", name: "27 cali · 4K · IPS · 60 Hz", price: 1899 },
        { id: "monitor-27-qhd-oled", name: "27 cali · 1440p · OLED · 240 Hz", price: 2999 },
        { id: "monitor-4k", name: "32 cale · 4K · IPS · 60 Hz", price: 2499 },
        { id: "monitor-4k-144", name: "32 cale · 4K · IPS · 144 Hz", price: 3999 },
        { id: "monitor-ultrawide", name: "34 cale · ultrawide 3440 × 1440 · 144 Hz", price: 2499 },
        { id: "monitor-superwide", name: "49 cali · super ultrawide · 5120 × 1440 · 144 Hz", price: 5499 }
      ]
    };

    const dualPcieBoardIds = new Set([
      "gigabyte-b550m", "gigabyte-b550m-k", "asus-tuf-b550m-wifi", "msi-b550-a-pro",
      "msi-x570s", "msi-b650m", "gigabyte-b650m-eagle", "asrock-b650m-pro-rs",
      "asrock-b650-pro-rs", "asus-prime-b650-plus-wifi", "msi-b650-gaming-plus",
      "msi-b650-tomahawk", "asus-tuf-b650-wifi", "msi-b850m", "asrock-b850-pro-a",
      "msi-b850-gaming-plus", "gigabyte-x670-aorus", "msi-x870e",
      "msi-z790-ddr5", "msi-pro-z790-p-wifi", "asus-prime-z790-p",
      "asrock-z790-pro-rs", "msi-b760-tomahawk", "msi-z890",
      "asrock-b860-pro-a", "asrock-b860-pro-rs", "gigabyte-b860-ds3h",
      "gigabyte-b860-eagle-wifi6e", "msi-pro-b860-p-wifi", "asus-prime-z890-p"
    ]);

    function getBoardPcieSlots(board) {
      if (!board) return 0;
      if (board.size === "Mini-ITX") return 1;
      return dualPcieBoardIds.has(board.id) ? 2 : 1;
    }

    function getBoardPcieLabel(board) {
      const slots = getBoardPcieSlots(board);
      if (!slots) return "brak danych PCIe";
      return `${slots} ${slots === 1 ? "wejście" : "wejścia"} PCIe x16/x8`;
    }

    function getGpuConnectorCount(gpu) {
      if (!gpu || gpu.id === "integrated") return 0;
      if (gpu.minPsu >= 850) return 4;
      if (gpu.minPsu >= 650) return 3;
      if (gpu.minPsu >= 550) return 2;
      if (gpu.minPsu >= 400) return 1;
      return 1;
    }

    function getPsuConnectorCount(power) {
      if (!power) return 0;
      if (power.wattage >= 1600) return 8;
      if (power.wattage >= 1200) return 6;
      if (power.wattage >= 1000) return 5;
      if (power.wattage >= 800) return 4;
      if (power.wattage >= 650) return 3;
      if (power.wattage >= 550) return 2;
      return 1;
    }

    const requiredParts = ["cpu", "motherboard", "graphics", "memory", "cooler", "storage", "power", "case"];
    const labels = {
      cpu: "Procesor",
      motherboard: "Płyta główna",
      graphics: "Grafika",
      graphics2: "Druga karta graficzna",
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

    const componentSelections = new Map<string, { container: HTMLElement, name: HTMLElement, price: HTMLElement, status: HTMLElement }>();
    Object.keys(labels).forEach((id) => {
      const select = document.querySelector<HTMLSelectElement>(`#${id}`);
      if (!select) throw new Error(`Nie znaleziono pola podzespołu: ${id}`);
      const container = document.createElement("div");
      container.className = "component-selection";
      container.hidden = true;
      const head = document.createElement("div");
      head.className = "component-selection-head";
      const name = document.createElement("span");
      name.className = "component-selection-name";
      const price = document.createElement("strong");
      price.className = "component-selection-price";
      const status = document.createElement("span");
      status.className = "component-selection-status";
      head.append(name, price);
      container.append(head, status);
      select.after(container);
      componentSelections.set(id, { container, name, price, status });
    });

    function money(value) {
      return new Intl.NumberFormat("pl-PL", { style: "currency", currency: "PLN", maximumFractionDigits: 0 }).format(value);
    }

    const picker = document.querySelector<HTMLDialogElement>("#component-picker");
    const pickerHeading = document.querySelector<HTMLElement>("#picker-heading");
    const pickerSearch = document.querySelector<HTMLInputElement>("#picker-search");
    const pickerSort = document.querySelector<HTMLSelectElement>("#picker-sort");
    const pickerNotice = document.querySelector<HTMLElement>("#picker-notice");
    const pickerCount = document.querySelector<HTMLElement>("#picker-count");
    const pickerResults = document.querySelector<HTMLElement>("#picker-results");
    const pickerEmpty = document.querySelector<HTMLElement>("#picker-empty");
    const pickerMore = document.querySelector<HTMLButtonElement>("#picker-more");
    const pickerClear = document.querySelector<HTMLButtonElement>("#picker-clear");
    const pickerClose = document.querySelector<HTMLButtonElement>("#picker-close");
    if (!picker || !pickerHeading || !pickerSearch || !pickerSort || !pickerNotice || !pickerCount || !pickerResults || !pickerEmpty || !pickerMore || !pickerClear || !pickerClose) {
      throw new Error("Nie znaleziono elementów katalogu podzespołów.");
    }

    const pickerTriggers = new Map<string, HTMLButtonElement>();
    let activePicker: HTMLSelectElement | null = null;
    let pickerVisibleCount = 8;

    function syncPickerTriggers() {
      pickerTriggers.forEach((trigger, id) => {
        const select = document.querySelector<HTMLSelectElement>(`#${id}`);
        if (!select) throw new Error(`Nie znaleziono pola podzespołu: ${id}`);
        trigger.disabled = select.disabled;
        trigger.textContent = select.disabled
          ? select.options[0]?.textContent || "Wybór niedostępny"
          : select.value ? "Zmień wybór →" : "Przeglądaj i wybierz →";
        trigger.setAttribute("aria-label", `${select.value ? "Zmień" : "Wybierz"}: ${labels[id]}`);
      });
    }

    function normalizeSearch(value: string) {
      return value.toLocaleLowerCase("pl-PL").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ł/g, "l");
    }

    function renderPicker() {
      if (!activePicker) return;
      const terms = normalizeSearch(pickerSearch.value.trim()).split(/\s+/).filter(Boolean);
      const products = [...activePicker.options]
        .filter((option) => option.value)
        .map((option) => productById[option.value])
        .filter((product) => terms.every((term) => normalizeSearch(`${product.name} ${product.price}`).includes(term)));
      products.sort((a, b) => pickerSort.value === "name"
        ? a.name.localeCompare(b.name, "pl")
        : pickerSort.value === "price-desc" ? b.price - a.price : a.price - b.price);

      pickerResults.replaceChildren();
      products.slice(0, pickerVisibleCount).forEach((product) => {
        const option = document.createElement("button");
        option.type = "button";
        option.className = "picker-option";
        option.setAttribute("aria-pressed", String(activePicker?.value === product.id));
        const name = document.createElement("span");
        name.className = "picker-option-name";
        name.textContent = `${product.name}${activePicker?.value === product.id ? " · Wybrano" : ""}`;
        const price = document.createElement("span");
        price.className = "picker-option-price";
        price.textContent = money(product.price);
        option.append(name, price);
        option.addEventListener("click", () => {
          if (!activePicker) return;
          if (activePicker.value !== product.id) {
            activePicker.value = product.id;
            activePicker.dispatchEvent(new Event("change", { bubbles: true }));
          }
          picker.close();
        });
        pickerResults.append(option);
      });
      pickerCount.textContent = `Pokazano ${Math.min(products.length, pickerVisibleCount)} z ${products.length} pozycji`;
      pickerEmpty.hidden = products.length > 0;
      pickerMore.hidden = products.length <= pickerVisibleCount;
      pickerClear.disabled = !activePicker.value;
    }

    if (typeof picker.showModal === "function") {
      Object.keys(labels).forEach((id) => {
        const select = document.querySelector<HTMLSelectElement>(`#${id}`);
        if (!select) throw new Error(`Nie znaleziono pola podzespołu: ${id}`);
        const trigger = document.createElement("button");
        trigger.type = "button";
        trigger.className = "picker-trigger";
        trigger.setAttribute("aria-haspopup", "dialog");
        trigger.addEventListener("click", () => {
          activePicker = select;
          pickerHeading.textContent = `Wybierz: ${labels[id]}`;
          pickerSearch.value = "";
          pickerSort.value = "price-asc";
          pickerVisibleCount = 8;
          const notice = id === "cpu"
            ? "Zmiana procesora zresetuje wybór płyty, grafiki, chłodzenia, pamięci i obudowy."
            : id === "motherboard" ? "Zmiana płyty zresetuje wybór pamięci i obudowy." : "";
          pickerNotice.textContent = select.value ? notice : "";
          pickerNotice.hidden = !pickerNotice.textContent;
          renderPicker();
          picker.showModal();
          pickerSearch.focus();
        });
        select.before(trigger);
        select.hidden = true;
        pickerTriggers.set(id, trigger);
      });
      pickerSearch.addEventListener("input", () => { pickerVisibleCount = 8; renderPicker(); });
      pickerSort.addEventListener("change", () => { pickerVisibleCount = 8; renderPicker(); });
      pickerMore.addEventListener("click", () => {
        const previousCount = pickerVisibleCount;
        pickerVisibleCount += 8;
        renderPicker();
        if (pickerMore.hidden) pickerResults.querySelectorAll<HTMLButtonElement>("button")[previousCount]?.focus();
      });
      pickerClear.addEventListener("click", () => {
        if (!activePicker) return;
        activePicker.value = "";
        activePicker.dispatchEvent(new Event("change", { bubbles: true }));
        picker.close();
      });
      picker.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          picker.close();
        }
      });
      pickerClose.addEventListener("click", () => picker.close());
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

    const CONFIG_STORAGE_KEY = "skladane-z-glowa-config";

    function currentConfigurationState() {
      const ids = ["cpu", "motherboard", "graphics", "graphics2", "memory", "cooler", "storage", "extraStorage", "power", "case", "monitor", "accessories", "shipping"];
      const state = {};
      ids.forEach((id) => {
        const element = document.querySelector(`#${id}`);
        if (element) state[id] = element.value;
      });
      state.windows = document.querySelector("#windows").checked;
      state.assembly = document.querySelector("#assembly").checked;
      return state;
    }

    function restoreConfigurationState(state) {
      if (!state) return;
      if (state.cpu) {
        document.querySelector("#cpu").value = state.cpu;
        updateProcessorDependencies();
      }
      if (state.motherboard) {
        document.querySelector("#motherboard").value = state.motherboard;
        updateBoardDependencies();
      }
      ["graphics", "graphics2", "memory", "cooler", "storage", "extraStorage", "power", "case", "monitor", "accessories", "shipping"].forEach((id) => {
        const element = document.querySelector(`#${id}`);
        if (element && state[id] && [...element.options].some((option) => option.value === state[id])) {
          element.value = state[id];
        }
      });
      if (typeof state.windows === "boolean") document.querySelector("#windows").checked = state.windows;
      if (typeof state.assembly === "boolean") document.querySelector("#assembly").checked = state.assembly;
      updateSummary();
    }

    function saveConfigurationState() {
      localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(currentConfigurationState()));
    }

    function getStateFromUrl() {
      const params = new URLSearchParams(window.location.search);
      const encoded = params.get("konfiguracja");
      if (!encoded) return null;
      try {
        return JSON.parse(atob(encoded));
      } catch (error) {
        return null;
      }
    }

    function configurationText() {
      const current = updateSummary();
      const lines = ["Konfiguracja komputera:"];
      current.summaryParts.forEach(([key, product]) => {
        if (product && !(key === "extraStorage" && product.id === "extra-none") && !(key === "monitor" && product.id === "monitor-none")) {
          lines.push(`${labels[key]}: ${product.name}${product.price ? ` (${money(product.price)})` : " (w cenie)"}`);
        }
      });
      lines.push(`Montaż i testy: ${current.assembly ? "250 zł" : "nie dodawano"}`);
      lines.push(`Windows 11 Home: ${current.windows ? "549 zł" : "nie dodawano"}`);
      lines.push(`Akcesoria: ${current.accessories.id === "none" ? "brak" : current.accessories.name}`);
      lines.push(`Dostawa: ${current.shipping.name}`);
      lines.push(`Suma konfiguracji: ${money(current.total)}.`);
      return lines.join("\n");
    }

    function updatePcPreview() {
      const cpu = chosen("cpu");
      const board = chosen("motherboard");
      const gpu = chosen("graphics");
      const gpu2Id = document.querySelector<HTMLSelectElement>("#graphics2")?.value;
      const gpu2 = gpu2Id && gpu2Id !== "graphics-none" ? productById[gpu2Id] : null;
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
      document.querySelector("#pc-gpu-name").textContent = gpu
        ? (gpu.id === "integrated" ? "Grafika zintegrowana" : `${gpu.name}${gpu2 ? ` + ${gpu2.name}` : ""}`)
        : "Wybierz kartę graficzną";
      document.querySelector("#pc-ram-name").textContent = ram ? ram.name : "Wybierz pamięć RAM";
      document.querySelector("#pc-cooler-name").textContent = cooler ? cooler.name : "Wybierz chłodzenie";
      document.querySelector("#pc-storage-name").textContent = storage ? storage.name : "Wybierz dysk";
      document.querySelector("#pc-extra-storage-name").textContent = extraStorage && extraStorage.id !== "extra-none" ? extraStorage.name : "Brak dodatkowego dysku";
      document.querySelector("#pc-power-name").textContent = power ? power.name : "Wybierz zasilacz";
      document.querySelector("#pc-case-name").textContent = pcCase ? pcCase.name : "Wybierz obudowę";
    }

    function updateProcessorDependencies() {
      const cpu = chosen("cpu");
      populate("motherboard", cpu ? catalog.motherboard.filter((board) => board.socket === cpu.socket) : [], cpu ? "Wybierz płytę główną" : "Najpierw wybierz procesor");
      populate("graphics", cpu ? catalog.graphics.filter((gpu) => gpu.id !== "integrated" || cpu.igpu) : [], cpu ? "Wybierz kartę graficzną" : "Najpierw wybierz procesor", cpu && cpu.igpu ? "integrated" : "");
      const secondaryGpuOptions = cpu
        ? [{ id: "graphics-none", name: "Bez drugiej karty", price: 0 }, ...catalog.graphics.filter((gpu) => gpu.id !== "integrated")]
        : [];
      populate("graphics2", secondaryGpuOptions, cpu ? "Wybierz drugą kartę" : "Najpierw wybierz procesor", "graphics-none");
      populate("cooler", cpu ? catalog.cooler.filter((cooler) => cooler.sockets.includes(cpu.socket) && (cooler.id !== "boxed" || cpu.boxedCooler)) : [], cpu ? "Wybierz chłodzenie" : "Najpierw wybierz procesor", cpu && cpu.boxedCooler ? "boxed" : "");
      populate("memory", [], "Najpierw wybierz płytę główną");
      populate("case", [], "Najpierw wybierz płytę główną");
      document.querySelector("#cpu-hint").textContent = cpu ? `${cpu.socket} · ${cpu.memory}${cpu.igpu ? " · grafika zintegrowana" : ""}` : "";
      document.querySelector("#motherboard-hint").textContent = "";
      document.querySelector("#graphics-hint").textContent = cpu && !cpu.igpu ? "Ten procesor nie ma grafiki zintegrowanej — wymaga osobnej karty graficznej." : "";
      document.querySelector("#memory-hint").textContent = "";
      document.querySelector("#cooler-hint").textContent = cpu && cpu.boxedCooler ? "Chłodzenie BOX jest uwzględnione w cenie procesora." : "";
      updateSummary();
    }

    function updateBoardDependencies() {
      const board = chosen("motherboard");
      populate("memory", board ? catalog.memory.filter((memory) => memory.type === board.memory) : [], "Najpierw wybierz płytę główną");
      populate("case", board ? catalog.case.filter((pcCase) => pcCase.sizes.includes(board.size)) : [], "Najpierw wybierz płytę główną");
      document.querySelector("#motherboard-hint").textContent = board
        ? `${board.socket} · ${board.memory} · format ${board.size} · ${getBoardPcieLabel(board)}`
        : "";
      const graphics2 = document.querySelector<HTMLSelectElement>("#graphics2");
      if (graphics2) graphics2.disabled = !board || getBoardPcieSlots(board) < 2;
      if (graphics2?.disabled) graphics2.value = "graphics-none";
      document.querySelector("#graphics2-hint").textContent = board
        ? getBoardPcieSlots(board) < 2
          ? "Ta płyta ma tylko jedno wejście PCIe dla pełnej karty — druga karta graficzna nie jest dostępna."
          : "Płyta ma co najmniej dwa wejścia PCIe. Sprawdź dostępne pasma x16/x8 dla długich kart."
        : "";
      updateSummary();
    }

    const gpuPerformance = {
      "integrated": 8,
      "gt-1030": 18,
      "gtx-1650": 32,
      "gtx-1660-super": 42,
      "rx-6500-xt": 34,
      "rx-6600": 46,
      "intel-arc-a380": 30,
      "rtx-3050": 44,
      "rtx-3060-12gb": 50,
      "rx-7600": 48,
      "rtx-4060": 56,
      "rx-7600-xt": 58,
      "rtx-4060-ti": 68,
      "intel-arc-b570": 50,
      "intel-arc-b580": 56,
      "rtx-5060": 62,
      "rtx-5060-ti-16gb": 72,
      "rx-7700-xt": 70,
      "rx-7800-xt": 78,
      "rx-7900-gre": 82,
      "rx-9060-xt": 72,
      "rx-9060-xt-8gb": 70,
      "rx-9070": 86,
      "rtx-5070": 82,
      "rtx-5070-ti": 92,
      "rtx-4070-ti-super": 88,
      "rx-9070-xt": 90,
      "rtx-5080": 98,
      "rtx-5090": 100
    };

    const cpuPerformance = {
      "ryzen-3-4100": 38,
      "ryzen-5-4500": 46,
      "ryzen-5-5500": 52,
      "ryzen-5-5500f": 54,
      "ryzen-5-5500gt": 53,
      "ryzen-5-5600x": 58,
      "ryzen-5600g": 54,
      "ryzen-7-5700g": 62,
      "ryzen-5-5600": 56,
      "ryzen-7-5700x": 64,
      "ryzen-7-5700x3d": 72,
      "ryzen-5-7500f": 68,
      "ryzen-5-8400f": 64,
      "ryzen-5-9600x": 78,
      "ryzen-7600": 72,
      "ryzen-7-7700": 80,
      "ryzen-7-9700x": 82,
      "ryzen-9-7900": 86,
      "ryzen-7-7800x3d": 92,
      "ryzen-9800x3d": 100,
      "ryzen-9-9900x": 88,
      "ryzen-9-9950x": 94,
      "ryzen-9-9950x3d": 100,
      "intel-i3-12100f": 48,
      "intel-i3-12100": 50,
      "intel-g7400": 28,
      "intel-i3-13100f-tray": 52,
      "intel-i3-14100f": 54,
      "intel-i3-14100": 54,
      "intel-i5-12400f": 58,
      "intel-i5-12400": 58,
      "intel-i5-13400f": 68,
      "intel-i5-13600k": 78,
      "intel-i5-14400": 72,
      "intel-i5-14400f": 72,
      "intel-i5-14600k": 82,
      "intel-i7-14700k": 88,
      "intel-i9-14900k": 92,
      "intel-ultra-5-245kf": 84,
      "intel-ultra-5-245k": 84,
      "intel-ultra-7-265k": 92,
      "intel-ultra-9-285k": 96
    };

    function estimateFps(cpu, gpu, ram) {
      if (!cpu || !gpu) return null;
      const gpuScore = gpuPerformance[gpu.id] || 20;
      const cpuScore = cpuPerformance[cpu.id] || 50;
      const ramAmount = Number.parseInt(ram?.name || "0", 10) || 0;
      const ramFactor = ramAmount >= 64 ? 1.05 : ramAmount >= 32 ? 1.03 : ramAmount >= 16 ? 1 : 0.92;
      const cpuFactor = 0.86 + (cpuScore / 100) * 0.14;
      const performanceFactor = gpuScore * cpuFactor * ramFactor;
      const games = [
        { name: "Counter-Strike 2", factor: 2.05 },
        { name: "Fortnite", factor: 1.55 },
        { name: "Cyberpunk 2077", factor: 0.82 }
      ];
      return games.map((game) => {
        const fps1080 = Math.round(performanceFactor * game.factor / 5) * 5;
        const fps1440 = Math.round(fps1080 * 0.72 / 5) * 5;
        const fps4k = Math.round(fps1080 * 0.44 / 5) * 5;
        return { name: game.name, fps1080, fps1440, fps4k };
      });
    }

    function estimatePower(cpu, gpu, gpu2, ram, power) {
      const cpuTdp = {
        "ryzen-3-4100": 65, "ryzen-5-4500": 65, "ryzen-5-5500": 65, "ryzen-5-5500f": 65, "ryzen-5-5500gt": 65, "ryzen-5-5600x": 65, "ryzen-5600g": 65, "ryzen-7-5700g": 65,
        "ryzen-5-5600": 65, "ryzen-7-5700x": 65, "ryzen-7-5700x3d": 65,
        "ryzen-5-7500f": 65, "ryzen-5-8400f": 65, "ryzen-5-9600x": 65, "ryzen-7600": 65, "ryzen-7-7700": 65,
        "ryzen-7-9700x": 65, "ryzen-9-7900": 65, "ryzen-7-7800x3d": 120,
        "ryzen-9800x3d": 120, "ryzen-9-9900x": 120, "ryzen-9-9950x": 170,
        "ryzen-9-9950x3d": 170, "intel-g7400": 46, "intel-i3-13100f-tray": 58, "intel-i3-14100f": 58, "intel-i3-14100": 60, "intel-i5-12400": 65, "intel-i5-14400f": 65
      };
      const gpuPower = {
        "integrated": 0, "gt-1030": 30, "gtx-1650": 75, "gtx-1660-super": 125,
        "rx-6500-xt": 63, "rx-6600": 132, "rtx-3050": 130, "rtx-3060-12gb": 170, "rx-7600": 165,
        "rtx-4060": 115, "rtx-4060-ti": 160, "rx-7600-xt": 190, "rtx-5060": 145, "rtx-5060-ti-16gb": 180,
        "rx-7700-xt": 245, "rx-7800-xt": 263, "rx-7900-gre": 260, "rx-9060-xt": 160, "rx-9060-xt-8gb": 150, "rx-9070": 220,
        "rtx-5070": 220, "rtx-5070-ti": 300, "rtx-4070-ti-super": 285,
        "rx-9070-xt": 304, "rtx-5080": 360, "rtx-5090": 575
      };
      const ramAmount = Number.parseInt(ram?.name || "0", 10) || 0;
      const ramLoad = ramAmount >= 128 ? 45 : ramAmount >= 64 ? 35 : ramAmount >= 32 ? 25 : ramAmount >= 16 ? 20 : 10;
      const load = (cpuTdp[cpu?.id] || 95)
        + (gpuPower[gpu?.id] || 0)
        + (gpu2 ? (gpuPower[gpu2.id] || 0) : 0)
        + ramLoad
        + 90;
      const recommended = Math.ceil(load * 1.30 / 50) * 50;
      return { load, recommended, wattage: power?.wattage || 0 };
    }

    function updateThermalAndPower(cpu, gpu, gpu2, ram, cooler, power) {
      const estimate = estimatePower(cpu, gpu, gpu2, ram, power);
      document.querySelector("#power-load").textContent = `~${estimate.load} W`;
      document.querySelector("#psu-status").textContent = power
        ? `${power.wattage} W zasilacz`
        : `zalecane ${estimate.recommended} W`;
      const usage = power ? Math.min(100, estimate.load / power.wattage * 100) : 0;
      document.querySelector("#power-bar").style.width = `${usage}%`;
      if (power && gpu?.minPsu) {
        const requiredPsu = gpu2?.minPsu ? gpu.minPsu + gpu2.minPsu : gpu.minPsu;
        if (power.wattage < requiredPsu) {
          document.querySelector("#psu-status").textContent = `Za mała moc dla konfiguracji GPU — zalecane co najmniej ${requiredPsu} W`;
        } else if (estimate.load > power.wattage * 0.9) {
          document.querySelector("#psu-status").textContent = `Ryzyko przeciążenia — zalecane ${estimate.recommended} W`;
        } else if (power.wattage + 100 >= estimate.recommended) {
          document.querySelector("#psu-status").textContent = `Zasilacz odpowiedni — rezerwa ok. ${power.wattage - estimate.load} W`;
        }
      }
      const isAio = cooler?.id.startsWith("aio-");
      const isPremium = ["tower-premium", "tower-dual-tower"].includes(cooler?.id);
      document.querySelector("#cooling-range").textContent = isAio
        ? "Temperatura: zwykle 55–75°C"
        : isPremium
          ? "Temperatura: zwykle 60–78°C"
          : "Temperatura: zwykle 65–85°C";
      document.querySelector("#noise-range").textContent = isAio
        ? "Hałas: 25–38 dB"
        : isPremium
          ? "Hałas: 28–40 dB"
          : "Hałas: 30–43 dB";
    }

    function updateFpsEstimate(cpu, gpu, ram) {
      const empty = document.querySelector("#fps-empty");
      const results = document.querySelector("#fps-results");
      results.replaceChildren();
      const estimates = estimateFps(cpu, gpu, ram);
      if (!estimates) {
        empty.hidden = false;
        return;
      }
      empty.hidden = true;
      estimates.forEach((game) => {
        const gameBlock = document.createElement("div");
        gameBlock.className = "fps-game";
        const gameName = document.createElement("div");
        gameName.className = "fps-game-name";
        const name = document.createElement("strong");
        name.textContent = game.name;
        const settings = document.createElement("span");
        settings.textContent = "Wysokie ustawienia";
        gameName.append(name, settings);
        gameBlock.append(gameName);
        const resolutions = [
          ["1080p", game.fps1080],
          ["1440p", game.fps1440],
          ["4K", game.fps4k]
        ];
        resolutions.forEach(([resolution, fps]) => {
          const row = document.createElement("div");
          row.className = "fps-row";
          const label = document.createElement("span");
          label.className = "fps-row-label";
          label.textContent = resolution;
          const track = document.createElement("div");
          track.className = "fps-bar-track";
          const bar = document.createElement("div");
          bar.className = "fps-bar";
          bar.style.width = `${Math.min(100, Math.round(fps / 240 * 100))}%`;
          track.append(bar);
          const value = document.createElement("strong");
          value.className = "fps-row-value";
          value.textContent = `~${fps} FPS`;
          row.append(label, track, value);
          gameBlock.append(row);
        });
        results.append(gameBlock);
      });
      const note = document.createElement("p");
      note.className = "fps-note";
      note.textContent = "Prognoza orientacyjna dla wysokich ustawień; realny wynik zależy od sterowników, chłodzenia i konfiguracji gry.";
      results.append(note);
    }

    function estimateWorkloads(cpu, gpu, ram, gpu2) {
      if (!cpu || !gpu || !ram) return null;
      const cpuScore = cpuPerformance[cpu.id] || 50;
      const gpuScore = gpuPerformance[gpu.id] || 20;
      const ramAmount = Number.parseInt(ram.name || "0", 10) || 0;
      const ramScore = Math.min(100, (ramAmount / 64) * 100);
      const gpuMemoryMatch = gpu.name.match(/(\d+) GB/);
      const gpuMemory = gpuMemoryMatch ? Number.parseInt(gpuMemoryMatch[1], 10) : 0;
      const gpu2MemoryMatch = gpu2?.name.match(/(\d+) GB/);
      const combinedGpuMemory = gpuMemory + (gpu2MemoryMatch ? Number.parseInt(gpu2MemoryMatch[1], 10) : 0);
      const gpuMemoryScore = Math.min(100, (combinedGpuMemory / 16) * 100);
      const dualGpuBonus = gpu2 ? 8 : 0;

      const applications = [
        {
          name: "DaVinci Resolve",
          score: Math.round(cpuScore * 0.35 + gpuScore * 0.45 + ramScore * 0.20),
          description: "Montaż 4K i korekcja kolorystyczna."
        },
        {
          name: "Adobe Premiere Pro",
          score: Math.round(cpuScore * 0.40 + gpuScore * 0.35 + ramScore * 0.25),
          description: "Montaż wielościeżkowy i renderowanie."
        },
        {
          name: "Adobe Photoshop",
          score: Math.round(cpuScore * 0.35 + gpuScore * 0.20 + ramScore * 0.45),
          description: "Duże pliki, warstwy i filtry generatywne."
        },
        {
          name: "Blender 3D",
          score: Math.round(cpuScore * 0.30 + gpuScore * 0.50 + ramScore * 0.20),
          description: "Modelowanie, renderowanie i symulacje."
        },
        {
          name: "AI i generowanie obrazów",
          score: Math.min(100, Math.round(gpuScore * 0.35 + gpuMemoryScore * 0.45 + cpuScore * 0.10 + ramScore * 0.10 + dualGpuBonus)),
          description: combinedGpuMemory >= 24
            ? "Gotowy do dużych modeli i konfiguracji wielokartowych."
            : combinedGpuMemory >= 12
            ? "Gotowy do lokalnych modeli i większych batchy."
            : gpuMemory >= 8
              ? "Lokalne modele średniej wielkości i generacja obrazu."
              : "Nadaje się do lekkich modeli i narzędzi w chmurze."
        },
        {
          name: "After Effects",
          score: Math.round(cpuScore * 0.35 + gpuScore * 0.30 + ramScore * 0.35),
          description: "Kompozycje, efekty i animacja 2D/3D."
        }
      ];
      return applications;
    }

    function workloadLabel(score) {
      if (score >= 85) return "Doskonała";
      if (score >= 70) return "Wysoka";
      if (score >= 55) return "Dobra";
      if (score >= 40) return "Średnia";
      return "Podstawowa";
    }

    function updateWorkloadEstimate(cpu, gpu, gpu2, ram) {
      const empty = document.querySelector("#workload-empty");
      const results = document.querySelector("#workload-results");
      results.replaceChildren();
      const applications = estimateWorkloads(cpu, gpu, ram, gpu2);
      if (!applications) {
        empty.hidden = false;
        return;
      }
      empty.hidden = true;
      applications.forEach((application) => {
        const item = document.createElement("article");
        item.className = "workload-item";
        const name = document.createElement("div");
        name.className = "workload-name";
        const title = document.createElement("strong");
        title.textContent = application.name;
        const score = document.createElement("span");
        score.textContent = `${application.score}/100 · ${workloadLabel(application.score)}`;
        name.append(title, score);
        const track = document.createElement("div");
        track.className = "workload-bar-track";
        const bar = document.createElement("div");
        bar.className = "workload-bar";
        bar.style.width = `${application.score}%`;
        track.append(bar);
        const description = document.createElement("p");
        description.textContent = application.description;
        item.append(name, track, description);
        results.append(item);
      });
      const note = document.createElement("p");
      note.className = "workload-note";
      note.textContent = "Ocena orientacyjna dla typowych projektów HD/4K i modeli AI. Wynik może się zmienić wraz z formatem plików, dodatkami i wersją programu.";
      results.append(note);
    }

    function updateSummary() {
      updatePcPreview();
      const cpu = chosen("cpu");
      const board = chosen("motherboard");
      const gpu = chosen("graphics");
      const gpu2Id = document.querySelector<HTMLSelectElement>("#graphics2")?.value;
      const gpu2 = gpu2Id && gpu2Id !== "graphics-none" ? productById[gpu2Id] : null;
      const ram = chosen("memory");
      const cooler = chosen("cooler");
      const drive = chosen("storage");
      const extraDrive = chosen("extraStorage");
      const power = chosen("power");
      const pcCase = chosen("case");
      const monitor = chosen("monitor");
      const windows = document.querySelector("#windows").checked;
      const assembly = document.querySelector("#assembly").checked;
      const accessoriesSelect = document.querySelector("#accessories");
      const accessoriesOption = accessoriesSelect.options[accessoriesSelect.selectedIndex];
      const accessories = {
        id: accessoriesSelect.value,
        name: accessoriesOption.textContent,
        price: Number(accessoriesOption.dataset.price || 0)
      };
      const shippingSelect = document.querySelector("#shipping");
      const shippingOption = shippingSelect.options[shippingSelect.selectedIndex];
      const shipping = {
        id: shippingSelect.value,
        name: shippingOption.textContent,
        price: Number(shippingOption.dataset.price || 0)
      };
      const requiredSelectionCount = requiredParts.filter((part) => chosen(part)).length;
      const warnings = [];
      const componentWarnings = new Map<string, string[]>();
      function addWarning(message: string, parts: string[]) {
        warnings.push(message);
        parts.forEach((part) => componentWarnings.set(part, [...(componentWarnings.get(part) || []), message]));
      }

      if (cpu && board && cpu.socket !== board.socket) addWarning("Procesor nie pasuje do gniazda płyty głównej.", ["cpu", "motherboard"]);
      if (board && ram && board.memory !== ram.type) addWarning("Pamięć RAM ma niezgodny typ.", ["motherboard", "memory"]);
      if (cpu && cooler && !cooler.sockets.includes(cpu.socket)) addWarning("Chłodzenie nie pasuje do procesora.", ["cpu", "cooler"]);
      if (gpu && gpu.id === "integrated" && cpu && !cpu.igpu) addWarning("Ten procesor wymaga dedykowanej karty graficznej.", ["cpu", "graphics"]);
      if (gpu && gpu.minPsu && power && power.wattage < gpu.minPsu) addWarning(`Do wybranej karty zalecany jest zasilacz o mocy co najmniej ${gpu.minPsu} W.`, ["graphics", "power"]);
      if (gpu && gpu.length && pcCase && gpu.length > pcCase.maxGpu) addWarning("Karta graficzna może nie zmieścić się w wybranej obudowie.", ["graphics", "case"]);
      if (gpu2 && pcCase && (gpu.length > pcCase.maxGpu || gpu2.length > pcCase.maxGpu)) {
        addWarning("Jedna lub obie karty mogą być za długie dla wybranej obudowy.", ["graphics", "graphics2", "case"]);
      }
      if (gpu2 && board && getBoardPcieSlots(board) < 2) addWarning("Ta płyta nie ma dwóch wejść PCIe x16/x8 dla dwóch pełnych kart graficznych.", ["motherboard", "graphics", "graphics2"]);
      if (gpu2 && gpu2.id === gpu?.id) addWarning("W przypadku dwóch identycznych kart potwierdź obsługę ich trybu przez aplikację i płytę; nie wszystkie nowoczesne systemy wymagają lub obsługują łączenie GPU.", ["graphics", "motherboard"]);
      if (gpu2 && power) {
        const primaryGpuLoad = gpu?.minPsu || 0;
        const dualGpuLoad = gpu2.minPsu ? primaryGpuLoad + gpu2.minPsu : primaryGpuLoad;
        if (gpu && dualGpuLoad && power.wattage < dualGpuLoad) {
          addWarning(`Dwie karty wymagają zasilacza o łącznej rekomendowanej mocy co najmniej ${dualGpuLoad} W.`, ["graphics", "graphics2", "power"]);
        }
      }
      if (power && cpu) {
        const estimate = estimatePower(cpu, gpu, gpu2, ram, power);
        if (power.wattage < estimate.recommended) {
          addWarning(`Dla całego zestawu zalecany jest zasilacz co najmniej ${estimate.recommended} W z zapasem 30%.`, ["cpu", "graphics", "graphics2", "memory", "power"]);
        }
        const gpuConnectors = getGpuConnectorCount(gpu) + getGpuConnectorCount(gpu2);
        const psuConnectors = getPsuConnectorCount(power);
        if (gpuConnectors > psuConnectors) {
          addWarning(`Do obu kart potrzebne jest ok. ${gpuConnectors} końcówek PCIe, a wybrany zasilacz deklaruje ${psuConnectors}.`, ["graphics", "graphics2", "power"]);
        }
      }
      if (board && pcCase && !pcCase.sizes.includes(board.size)) addWarning("Płyta główna nie pasuje do wybranej obudowy.", ["motherboard", "case"]);
      const ramAmount = Number.parseInt(ram?.name || "0", 10) || 0;
      if (ramAmount && ramAmount < 16) addWarning("16 GB RAM to minimum dla komfortowej pracy i nowych gier.", ["memory"]);
      if (ramAmount > 64 && !["ai", "creator"].includes(document.querySelector("#purpose-filter").value)) {
        addWarning("Powyżej 64 GB RAM jest zwykle konieczne dopiero dla AI, renderowania lub dużych baz.", ["memory"]);
      }
      componentSelections.forEach((elements, id) => {
        const product = chosen(id);
        elements.container.hidden = !product;
        if (!product) return;
        const issues = componentWarnings.get(id) || [];
        elements.name.textContent = product.name;
        elements.price.textContent = money(product.price);
        elements.status.textContent = issues.length ? `Uwaga: ${issues.join(" ")}` : "Wybrano · zgodność zestawu w podsumowaniu";
        elements.status.classList.toggle("warning", issues.length > 0);
      });
      syncPickerTriggers();

      const list = document.querySelector("#summary-list");
      list.replaceChildren();
      const summaryParts = [
        ["cpu", cpu],
        ["motherboard", board],
        ["graphics", gpu],
        ["graphics2", gpu2],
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

      if (cpu && assembly) {
        total += 250;
        const assemblyRow = document.createElement("li");
        const assemblyLabel = document.createElement("span");
        const assemblyPrice = document.createElement("strong");
        assemblyLabel.textContent = "Montaż i testy";
        assemblyPrice.textContent = money(250);
        assemblyRow.append(assemblyLabel, assemblyPrice);
        list.append(assemblyRow);
      }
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
      if (accessories.price > 0) {
        total += accessories.price;
        const accessoriesRow = document.createElement("li");
        const accessoriesLabel = document.createElement("span");
        const accessoriesPrice = document.createElement("strong");
        accessoriesLabel.textContent = "Akcesoria";
        accessoriesPrice.textContent = money(accessories.price);
        accessoriesRow.append(accessoriesLabel, accessoriesPrice);
        list.append(accessoriesRow);
      }
      if (shipping.price > 0) {
        total += shipping.price;
        const shippingRow = document.createElement("li");
        const shippingLabel = document.createElement("span");
        const shippingPrice = document.createElement("strong");
        shippingLabel.textContent = "Dostawa";
        shippingPrice.textContent = money(shipping.price);
        shippingRow.append(shippingLabel, shippingPrice);
        list.append(shippingRow);
      }

      if (!list.children.length) {
        const empty = document.createElement("li");
        empty.className = "summary-empty";
        empty.textContent = "Wybierz podzespoły, aby zbudować zestaw.";
        list.append(empty);
      }

      document.querySelector("#total").textContent = money(total);
      document.querySelector("#mobile-total").textContent = money(total);
      let partsTotal = 0;
      summaryParts.forEach(([, product]) => { if (product) partsTotal += product.price; });
      document.querySelector("#parts-total").textContent = money(partsTotal);
      document.querySelector("#assembly-total").textContent = money(assembly && cpu ? 250 : 0);
      document.querySelector("#services-total").textContent = money(windows ? 549 : 0);
      document.querySelector("#delivery-total").textContent = money(accessories.price + shipping.price);
      updateThermalAndPower(cpu, gpu, gpu2, ram, cooler, power);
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

      updateFpsEstimate(cpu, gpu, ram);
      updateWorkloadEstimate(cpu, gpu, gpu2, ram);
      saveConfigurationState();
      document.querySelector("#send-config").disabled = requiredSelectionCount !== requiredParts.length || warnings.length > 0;
      return {
        summaryParts,
        total,
        windows,
        assembly,
        accessories,
        shipping,
        fps: estimateFps(cpu, gpu, ram),
        workloads: estimateWorkloads(cpu, gpu, ram)
      };
    }

    populate("cpu", catalog.cpu, "Wybierz procesor");
    populate("motherboard", [], "Najpierw wybierz procesor");
    populate("graphics", [], "Najpierw wybierz procesor");
    populate("graphics2", [{ id: "graphics-none", name: "Bez drugiej karty", price: 0 }], "Najpierw wybierz procesor", "graphics-none");
    populate("memory", [], "Najpierw wybierz płytę główną");
    populate("cooler", [], "Najpierw wybierz procesor");
    populate("storage", catalog.storage, "Wybierz dysk główny");
    populate("extraStorage", catalog.extraStorage, "Wybierz dodatkowy dysk", "extra-none");
    populate("power", catalog.power, "Wybierz zasilacz");
    populate("case", [], "Najpierw wybierz płytę główną");
    populate("monitor", catalog.monitor, "Wybierz monitor", "monitor-none");
    const sharedState = getStateFromUrl();
    const savedState = sharedState || (() => {
      try {
        return JSON.parse(localStorage.getItem(CONFIG_STORAGE_KEY));
      } catch (error) {
        return null;
      }
    })();
    if (savedState) restoreConfigurationState(savedState);
    updateSummary();

    const stepPanels = document.querySelectorAll<HTMLElement>(".step-panel");
    const stepNavigation = document.querySelector<HTMLElement>(".step-navigation");
    const stepControls = document.querySelector<HTMLElement>(".step-controls");
    const stepButtons = document.querySelectorAll<HTMLButtonElement>(".step-navigation button");
    const previousStep = document.querySelector<HTMLButtonElement>("#step-previous");
    const nextStep = document.querySelector<HTMLButtonElement>("#step-next");
    const summaryHeading = document.querySelector<HTMLElement>("#summary h2");
    if (!stepNavigation || !stepControls || !previousStep || !nextStep || !summaryHeading || stepPanels.length !== stepButtons.length || stepPanels.length === 0) {
      throw new Error("Nie udało się uruchomić kroków konfiguratora.");
    }

    let activeStep = 0;
    function showStep(index: number, focus = false) {
      activeStep = index;
      stepPanels.forEach((panel, panelIndex) => { panel.hidden = panelIndex !== index; });
      stepButtons.forEach((button, buttonIndex) => {
        if (buttonIndex === index) button.setAttribute("aria-current", "step");
        else button.removeAttribute("aria-current");
      });
      previousStep.disabled = index === 0;
      nextStep.textContent = index === stepPanels.length - 1 ? "Zobacz podsumowanie →" : "Następny krok →";
      if (focus) stepPanels[index].querySelector<HTMLElement>(".step-heading h2")?.focus();
    }

    stepButtons.forEach((button, index) => button.addEventListener("click", () => showStep(index, true)));
    previousStep.addEventListener("click", () => showStep(activeStep - 1, true));
    nextStep.addEventListener("click", () => {
      if (activeStep < stepPanels.length - 1) showStep(activeStep + 1, true);
      else summaryHeading.focus();
    });
    showStep(0);
    stepNavigation.hidden = false;
    stepControls.hidden = false;
    document.querySelector<HTMLElement>("#mobile-price-bar").hidden = false;

    document.querySelector("#cpu").addEventListener("change", updateProcessorDependencies);
    document.querySelector("#motherboard").addEventListener("change", updateBoardDependencies);
    document.querySelectorAll(".component-card select").forEach((select) => {
      if (select.id !== "cpu" && select.id !== "motherboard") {
        select.addEventListener("change", updateSummary);
      }
    });
    document.querySelector("#windows").addEventListener("change", updateSummary);
    document.querySelector("#assembly").addEventListener("change", updateSummary);
    document.querySelector("#accessories").addEventListener("change", updateSummary);
    document.querySelector("#shipping").addEventListener("change", updateSummary);
    document.querySelector("#pc-light-toggle").addEventListener("click", (event) => {
      const button = event.currentTarget;
      const lightsOn = button.getAttribute("aria-pressed") !== "true";
      button.setAttribute("aria-pressed", String(lightsOn));
      button.textContent = lightsOn ? "◉ Podświetlenie włączone" : "○ Podświetlenie wyłączone";
      document.querySelector("#pc-preview").classList.toggle("lights-off", !lightsOn);
    });

    function setSelectIfAvailable(id, value) {
      const element = document.querySelector(`#${id}`);
      if (!element || ![...element.options].some((option) => option.value === value)) {
        throw new Error(`Nie można wybrać części ${value} w polu ${id}.`);
      }
      element.value = value;
      element.dispatchEvent(new Event("change"));
    }

    type QuickProfile = {
      cpu: string; motherboard: string; graphics: string; memory: string;
      cooler: string; storage: string; power: string; case: string;
      graphics2?: string;
    };

    const basicProfile: QuickProfile = {
      cpu: "intel-i3-12100", motherboard: "msi-pro-h610m-e-ddr4", graphics: "integrated",
      memory: "ddr4-16", cooler: "boxed", storage: "sata-480gb", power: "psu-400", case: "case-matx"
    };
    const gamingProfiles: QuickProfile[] = [
      { cpu: "ryzen-5-5600", motherboard: "gigabyte-b550m", graphics: "rx-6600", memory: "ddr4-16", cooler: "boxed", storage: "nvme-500gb-gen4", power: "psu-550", case: "case-matx" },
      { cpu: "ryzen-5-8400f", motherboard: "msi-b650m", graphics: "rx-7600", memory: "ddr5-kingston-fury-16-kit-5200", cooler: "boxed", storage: "nvme-1tb", power: "psu-750-bronze", case: "case-atx" },
      { cpu: "ryzen-7-7800x3d", motherboard: "msi-b650m", graphics: "rx-7800-xt", memory: "ddr5-goodram-irdm-32-6000", cooler: "tower-premium", storage: "nvme-2tb", power: "psu-850", case: "case-atx-airflow" },
      { cpu: "ryzen-9800x3d", motherboard: "msi-b650m", graphics: "rtx-5080", memory: "ddr5-goodram-irdm-32-6000", cooler: "tower-premium", storage: "nvme-4tb", power: "psu-1000", case: "case-premium" }
    ];
    const profileOverrides: Record<string, Partial<QuickProfile>[]> = {
      gaming: [{}, {}, {}, {}],
      work: [
        { cpu: "ryzen-7-5700g", graphics: "integrated", memory: "ddr4-32", storage: "nvme-1tb", power: "psu-500" },
        { cpu: "ryzen-7-9700x", graphics: "integrated", cooler: "tower-premium", storage: "nvme-2tb", power: "psu-550" },
        { cpu: "ryzen-9-9900x", motherboard: "msi-b650-tomahawk", graphics: "integrated", storage: "nvme-8tb", power: "psu-550" },
        { cpu: "ryzen-9-9950x", motherboard: "msi-x870e", graphics: "integrated", memory: "ddr5-crucial-64-5600", cooler: "aio-360", power: "psu-750" }
      ],
      creator: [
        { graphics: "rtx-3050", memory: "ddr4-32", storage: "sata-480gb" },
        { cpu: "ryzen-7600", graphics: "rtx-4060", storage: "nvme-500gb-gen4" },
        { cpu: "ryzen-7-7700", graphics: "rtx-5070", cooler: "tower-basic", case: "case-atx" },
        { cpu: "ryzen-9-9900x" }
      ],
      ai: [
        { graphics: "rtx-3050", memory: "ddr4-32", storage: "sata-480gb" },
        { graphics: "rtx-4060" },
        { cpu: "ryzen-7600", graphics: "rtx-5070" },
        { cpu: "ryzen-9-9900x" }
      ]
    };

    function applyProfile() {
      const budgetSelect = document.querySelector<HTMLSelectElement>("#budget-filter");
      const customBudgetWrap = document.querySelector<HTMLElement>("#custom-budget-wrap");
      const customBudgetInput = document.querySelector<HTMLInputElement>("#custom-budget");
      if (!budgetSelect || !customBudgetWrap || !customBudgetInput) {
        throw new Error("Nie znaleziono pól budżetu.");
      }
      const budgetValue = budgetSelect.value === "custom"
        ? customBudgetInput.value
        : budgetSelect.value;
      const budget = budgetValue ? Number(budgetValue) : Infinity;
      if (budgetSelect.value === "custom" && (!Number.isFinite(budget) || budget < 1000)) {
        const error = document.querySelector<HTMLElement>("#profile-error");
        if (!error) throw new Error("Nie znaleziono komunikatu szybkiego doboru.");
        error.textContent = "Podaj własną kwotę budżetu (minimum 1000 zł).";
        error.hidden = false;
        return;
      }
      if (budgetSelect.value === "custom" && budget > 100000) {
        const error = document.querySelector<HTMLElement>("#profile-error");
        if (!error) throw new Error("Nie znaleziono komunikatu szybkiego doboru.");
        error.textContent = "Własna kwota może wynosić maksymalnie 100 000 zł.";
        error.hidden = false;
        return;
      }
      const purpose = document.querySelector("#purpose-filter").value;
      const resolution = document.querySelector("#resolution-filter").value;
      const game = document.querySelector("#game-filter").value;
      const overrides = profileOverrides[purpose];
      if (!overrides) throw new Error(`Nieznane przeznaczenie zestawu: ${purpose}`);
      const current = updateSummary();
      const coreTotal = current.summaryParts.reduce((sum, [key, product]) =>
        sum + (requiredParts.includes(key) && product ? product.price : 0), 0);
      const currentMonitor = chosen("monitor");
      const extrasTotal = current.total - coreTotal - (currentMonitor?.price || 0);
      const monitorId = purpose === "work"
        ? "monitor-fhd"
        : resolution === "4k"
          ? "monitor-27-4k-60"
          : resolution === "1440"
            ? "monitor-qhd"
            : game === "esports"
              ? "monitor-fhd-240"
              : "monitor-fhd";
      const monitor = productById[monitorId];
      if (!monitor) throw new Error(`Nie znaleziono monitora ${monitorId}.`);
      const candidates = [basicProfile, ...gamingProfiles.map((profile, index) => {
        const candidate = { ...profile, ...overrides[index] };
        if (purpose !== "work" && (resolution === "4k" || game === "triplea")) {
          const gpuByTier = ["", "rx-7600", "rx-7800-xt", "rtx-5070-ti", "rtx-5090"];
          if (index > 0) candidate.graphics = gpuByTier[index];
        }
        if (game === "esports" && resolution === "1080") {
          const cpuByTier = ["", "ryzen-7600", "ryzen-7-7800x3d", "ryzen-9800x3d"];
          if (index > 0) candidate.cpu = cpuByTier[index] || candidate.cpu;
          if (candidate.graphics !== "integrated") candidate.memory = index >= 2
            ? "ddr5-goodram-irdm-32-6000"
            : "ddr5-kingston-fury-16-kit-5200";
        }
        return candidate;
      }), ...(purpose !== "work"
        ? [{
            cpu: "ryzen-7-7800x3d",
            motherboard: "msi-b650m",
            graphics: "rtx-4060-ti",
            memory: "ddr5-32",
            cooler: "tower-basic",
            storage: "nvme-2tb",
            power: "psu-750",
            case: "case-atx"
          }, {
            cpu: "ryzen-7600",
            motherboard: "msi-b650m",
            graphics: "rx-7600",
            memory: "ddr5-32",
            cooler: "tower-basic",
            storage: "nvme-2tb",
            power: "psu-650",
            case: "case-atx"
          }, {
            cpu: "ryzen-7-7700",
            motherboard: "msi-b650m",
            graphics: "rtx-4070-ti-super",
            memory: "ddr5-crucial-32-5600",
            cooler: "tower-premium",
            storage: "nvme-2tb",
            power: "psu-850",
            case: "case-atx-airflow"
          }, {
            cpu: "ryzen-9-7900",
            motherboard: "msi-b650-tomahawk",
            graphics: "rtx-5080",
            memory: "ddr5-goodram-irdm-32-6000",
            cooler: "tower-dual-tower",
            storage: "nvme-4tb",
            power: "psu-1000",
            case: "case-premium"
          }, {
            cpu: "ryzen-9-9950x",
            motherboard: "msi-x870e",
            graphics: "rtx-5090",
            memory: "ddr5-64",
            cooler: "aio-360",
            storage: "nvme-4tb",
            power: "psu-1200",
            case: "case-full-tower"
          }]
        : []), ...((purpose !== "work" || new URLSearchParams(window.location.search).get("dual") === "1")
        ? [{
            cpu: "ryzen-9-9950x3d",
            motherboard: "msi-x870e",
            graphics: "rtx-5090",
            graphics2: "rtx-5090",
            memory: "ddr5-128",
            cooler: "aio-420",
            storage: "nvme-8tb",
            power: "psu-1600",
            case: "case-full-tower"
          }]
        : [])];
      const priced = candidates.map((profile) => ({
        profile,
        total: Object.values(profile).reduce((sum, id) => {
          const product = productById[id];
          if (!product) throw new Error(`Nie znaleziono części z szybkiego doboru: ${id}`);
          return sum + product.price;
        }, extrasTotal + monitor.price)
      }));
      const fitting = priced
        .filter((candidate) => candidate.total <= budget)
        .sort((a, b) => b.total - a.total);
      const error = document.querySelector<HTMLElement>("#profile-error");
      const result = document.querySelector<HTMLElement>("#profile-result");
      if (!error || !result) throw new Error("Nie znaleziono komunikatów szybkiego doboru.");
      error.hidden = true;
      result.hidden = true;
      if (!fitting.length) {
        const minimum = Math.min(...priced.map((candidate) => candidate.total));
        error.textContent = `Żadna propozycja z wybranymi dodatkami nie mieści się w budżecie. Najtańsza kosztuje ${money(minimum)}. Zwiększ budżet lub zmień dodatki. Obecna konfiguracja nie została zmieniona.`;
        error.hidden = false;
        return;
      }
      const { profile } = fitting[0];
      setSelectIfAvailable("cpu", profile.cpu);
      setSelectIfAvailable("motherboard", profile.motherboard);
      setSelectIfAvailable("graphics", profile.graphics);
      setSelectIfAvailable("graphics2", profile.graphics2 || "graphics-none");
      setSelectIfAvailable("memory", profile.memory);
      setSelectIfAvailable("cooler", profile.cooler);
      setSelectIfAvailable("storage", profile.storage);
      setSelectIfAvailable("power", profile.power);
      setSelectIfAvailable("case", profile.case);
      setSelectIfAvailable("monitor", monitorId);
      const { total } = updateSummary();
      result.textContent = `Propozycja kosztuje ${money(total)}${budgetValue ? ` z budżetu ${money(budget)}` : ""}, łącznie z wybranymi dodatkami i doborem możliwie najbliższym maksymalnemu limitowi.${profile === basicProfile && purpose !== "work" ? " To podstawowy zestaw z grafiką zintegrowaną; możliwości w grach, montażu i AI są ograniczone." : ""}`;
      result.hidden = false;
      document.querySelector("#components").scrollIntoView({ behavior: "smooth", block: "start" });
    }

    document.querySelector("#apply-filter").addEventListener("click", applyProfile);
    document.querySelector<HTMLSelectElement>("#budget-filter").addEventListener("change", (event) => {
      const select = event.currentTarget as HTMLSelectElement;
      const customWrap = document.querySelector<HTMLElement>("#custom-budget-wrap");
      if (customWrap) customWrap.hidden = select.value !== "custom";
      if (select.value === "custom") {
        document.querySelector<HTMLInputElement>("#custom-budget")?.focus();
      }
    });

    function applyAssistantQuery() {
      const params = new URLSearchParams(window.location.search);
      if (!params.has("budget") && !params.has("purpose") && !params.has("resolution")) return;
      const budgetSelect = document.querySelector<HTMLSelectElement>("#budget-filter");
      const customBudget = document.querySelector<HTMLInputElement>("#custom-budget");
      const customWrap = document.querySelector<HTMLElement>("#custom-budget-wrap");
      const budget = params.get("budget");
      if (budgetSelect && budget) {
        const preset = [...budgetSelect.options].some((option) => option.value === budget);
        if (preset) budgetSelect.value = budget;
        else {
          budgetSelect.value = "custom";
          if (customBudget) customBudget.value = budget;
          if (customWrap) customWrap.hidden = false;
        }
      }
      const purpose = params.get("purpose");
      const resolution = params.get("resolution");
      const game = params.get("game");
      if (purpose) document.querySelector<HTMLSelectElement>("#purpose-filter").value = purpose;
      if (resolution) document.querySelector<HTMLSelectElement>("#resolution-filter").value = resolution;
      if (game) document.querySelector<HTMLSelectElement>("#game-filter").value = game;
      applyProfile();
    }

    applyAssistantQuery();
    document.querySelector("#components").addEventListener("change", () => {
      document.querySelector<HTMLElement>("#profile-error").hidden = true;
      document.querySelector<HTMLElement>("#profile-result").hidden = true;
    });
    document.querySelector(".builder-filters").addEventListener("change", () => {
      document.querySelector<HTMLElement>("#profile-error").hidden = true;
      document.querySelector<HTMLElement>("#profile-result").hidden = true;
    });

    document.querySelector("#reset-config").addEventListener("click", () => {
      localStorage.removeItem(CONFIG_STORAGE_KEY);
      window.location.href = "konfigurator.html";
    });

    document.querySelector("#copy-config").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(configurationText());
        document.querySelector("#copy-config").textContent = "Skopiowano";
      } catch (error) {
        window.prompt("Skopiuj konfigurację:", configurationText());
      }
    });

    document.querySelector("#share-config").addEventListener("click", async () => {
      const encoded = btoa(JSON.stringify(currentConfigurationState()));
      const url = new URL(window.location.href);
      url.searchParams.set("konfiguracja", encoded);
      history.replaceState(null, "", url);
      try {
        await navigator.share({ title: "Konfiguracja komputera", text: "Moja konfiguracja komputera", url: url.toString() });
      } catch (error) {
        await navigator.clipboard.writeText(url.toString()).catch(() => {});
        document.querySelector("#share-config").textContent = "Link skopiowany";
      }
    });

    function snapshotForCompare() {
      const current = updateSummary();
      return {
        cpu: chosen("cpu")?.name || "Nie wybrano",
        gpu: chosen("graphics")?.name || "Nie wybrano",
        ram: chosen("memory")?.name || "Nie wybrano",
        power: chosen("power")?.name || "Nie wybrano",
        total: current.total,
        state: currentConfigurationState()
      };
    }

    function renderComparison() {
      const grid = document.querySelector("#compare-grid");
      const compareA = JSON.parse(localStorage.getItem("config-compare-a") || "null");
      const compareB = JSON.parse(localStorage.getItem("config-compare-b") || "null");
      if (!compareA && !compareB) {
        grid.innerHTML = "<p>Porównaj dwa gotowe warianty zapisane w podsumowaniu.</p>";
        return;
      }
      grid.replaceChildren();
      [compareA, compareB].forEach((item, index) => {
        const box = document.createElement("article");
        box.className = "compare-item";
        if (!item) {
          box.innerHTML = `<strong>Konfiguracja ${index === 0 ? "A" : "B"}</strong><span>Nie zapisana</span>`;
        } else {
          box.innerHTML = `<strong>Konfiguracja ${index === 0 ? "A" : "B"} — ${money(item.total)}</strong>
            <span>${item.cpu}</span><span>${item.gpu}</span><span>${item.ram}</span><span>${item.power}</span>`;
        }
        grid.append(box);
      });
    }

    document.querySelector("#save-compare-a").addEventListener("click", () => {
      localStorage.setItem("config-compare-a", JSON.stringify(snapshotForCompare()));
      renderComparison();
    });
    document.querySelector("#save-compare-b").addEventListener("click", () => {
      localStorage.setItem("config-compare-b", JSON.stringify(snapshotForCompare()));
      renderComparison();
    });
    document.querySelector("#clear-compare").addEventListener("click", () => {
      localStorage.removeItem("config-compare-a");
      localStorage.removeItem("config-compare-b");
      renderComparison();
    });
    renderComparison();

    document.querySelector("#send-config").addEventListener("click", () => {
      const current = updateSummary();
      const lines = ["Proszę o wycenę własnej konfiguracji:"];
      current.summaryParts.forEach(([key, product]) => {
        if (product && !(key === "extraStorage" && product.id === "extra-none") && !(key === "monitor" && product.id === "monitor-none")) {
          lines.push(`${labels[key]}: ${product.name}${product.price ? ` (${money(product.price)})` : " (w cenie)"}`);
        }
      });
      lines.push(current.assembly ? "Montaż i testy: 250 zł" : "Montaż i testy: nie dodawaj");
      lines.push(current.windows ? "Windows 11 Home: 549 zł" : "Windows 11 Home: nie dodawaj");
      lines.push(`Akcesoria: ${current.accessories.id === "none" ? "bez akcesoriów" : current.accessories.name} (${money(current.accessories.price)})`);
      lines.push(`Dostawa: ${current.shipping.name} (${money(current.shipping.price)})`);
      lines.push(`Suma konfiguracji: ${money(current.total)}.`);
      if (current.fps) {
        lines.push("Szacunkowy FPS:");
        current.fps.forEach((game) => {
          lines.push(`${game.name}: ${game.fps1080} FPS / 1080p, ${game.fps1440} FPS / 1440p, ${game.fps4k} FPS / 4K`);
        });
      }
      if (current.workloads) {
        lines.push("Gotowość do pracy specjalistycznej:");
        current.workloads.forEach((application) => {
          lines.push(`${application.name}: ${application.score}/100 — ${workloadLabel(application.score)}`);
        });
      }
      lines.push("Proszę o potwierdzenie dostępności i ostatecznej wyceny.");
      const params = new URLSearchParams({ konfiguracja: lines.join("\n") });
      const loader = document.querySelector("#page-loader");
      loader.hidden = false;
      window.setTimeout(() => {
        window.location.href = `panel-klienta.html?${params.toString()}`;
      }, 450);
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

export {}
