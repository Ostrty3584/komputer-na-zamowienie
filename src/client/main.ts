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

    const stationPresets = {
      Start: {
        purpose: "Praca i nauka",
        details: "Interesuje mnie gotowy zestaw Start. Proszę o aktualną cenę i dostępność."
      },
      Gaming: {
        purpose: "Gry",
        details: "Interesuje mnie gotowy zestaw Gaming. Proszę o aktualną cenę i dostępność."
      },
      "Gaming-4000": {
        purpose: "Gry",
        details: "Interesuje mnie zestaw Gaming Start za 4000 zł. Proszę o potwierdzenie ceny, dostępności i konfiguracji."
      },
      "Gaming-6500": {
        purpose: "Gry",
        details: "Interesuje mnie zestaw Gaming Plus za 6500 zł do gier w 1440p. Proszę o potwierdzenie ceny, dostępności i konfiguracji."
      },
      "Gaming-10000": {
        purpose: "Gry",
        details: "Interesuje mnie zestaw Gaming Pro za 10000 zł. Proszę o potwierdzenie ceny, dostępności i konfiguracji."
      },
      "Creator-10000": {
        purpose: "Tworzenie / montaż",
        details: "Interesuje mnie zestaw Creator Start za 10000 zł do montażu wideo, grafiki 3D i streamingu. Proszę o potwierdzenie ceny, dostępności i konfiguracji."
      },
      "Creator-15000": {
        purpose: "Tworzenie / montaż",
        details: "Interesuje mnie zestaw Creator Pro za 15000 zł do montażu wideo, grafiki 3D i streamingu. Proszę o potwierdzenie ceny, dostępności i konfiguracji."
      },
      "Creator-25000": {
        purpose: "Tworzenie / montaż",
        details: "Interesuje mnie zestaw Creator Ultra za 25000 zł do montażu wideo, grafiki 3D i streamingu. Proszę o potwierdzenie ceny, dostępności i konfiguracji."
      },
      Creator: {
        purpose: "Tworzenie / montaż",
        details: "Interesuje mnie gotowy zestaw Creator. Proszę o aktualną cenę i dostępność."
      }
    };
    const selectedStation = new URLSearchParams(window.location.search).get("zestaw");
    const stationPreset = stationPresets[selectedStation];
    const customConfiguration = new URLSearchParams(window.location.search).get("konfiguracja");
    if (customConfiguration) {
      const form = document.querySelector("#contact-form");
      form.elements.purpose.value = "Inne zastosowanie";
      form.elements.details.value = customConfiguration;
    } else if (stationPreset) {
      const form = document.querySelector("#contact-form");
      form.elements.purpose.value = stationPreset.purpose;
      form.elements.details.value = stationPreset.details;
    }

    document.querySelector("#contact-form").addEventListener("submit", (event) => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      const subject = `Zapytanie o komputer — ${form.get("name")}`;
      const body = [
        `Cześć! Mam na imię ${form.get("name")}.`,
        `Mój adres e-mail: ${form.get("email")}.`,
        `Zastosowanie komputera: ${form.get("purpose")}.`,
        `Dodatkowe informacje: ${form.get("details") || "Brak."}`
      ].join("\n");
      const recipient = "kacperostrowski3584@gmail.com";
      window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });

    document.querySelector("#year").textContent = new Date().getFullYear();

export {}
