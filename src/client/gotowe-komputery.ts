const menuButton = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");
    const startDetailsToggle = document.querySelector(".start-details-toggle");
    const startDetails = document.querySelector("#start-specs-panel");
    const gamingDetailsToggle = document.querySelector(".gaming-details-toggle");
    const gamingDetails = document.querySelector("#gaming-specs-panel");
    const creatorDetailsToggle = document.querySelector(".creator-details-toggle");
    const creatorDetails = document.querySelector("#creator-specs-panel");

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

    startDetailsToggle.addEventListener("click", () => {
      const isExpanded = startDetailsToggle.getAttribute("aria-expanded") === "true";
      startDetails.hidden = isExpanded;
      startDetailsToggle.setAttribute("aria-expanded", String(!isExpanded));
      startDetailsToggle.querySelector(".button-label").textContent = isExpanded
        ? "Wybieram Start"
        : "Ukryj szczegóły Start";
      (isExpanded ? startDetailsToggle : startDetails).scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    });

    gamingDetailsToggle.addEventListener("click", () => {
      const isExpanded = gamingDetailsToggle.getAttribute("aria-expanded") === "true";
      gamingDetails.hidden = isExpanded;
      gamingDetailsToggle.setAttribute("aria-expanded", String(!isExpanded));
      gamingDetailsToggle.querySelector(".button-label").textContent = isExpanded
        ? "Wybieram Gaming"
        : "Ukryj zestawy Gaming";
      (isExpanded ? gamingDetailsToggle : gamingDetails).scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    });

    creatorDetailsToggle.addEventListener("click", () => {
      const isExpanded = creatorDetailsToggle.getAttribute("aria-expanded") === "true";
      creatorDetails.hidden = isExpanded;
      creatorDetailsToggle.setAttribute("aria-expanded", String(!isExpanded));
      creatorDetailsToggle.querySelector(".button-label").textContent = isExpanded
        ? "Wybieram Creator"
        : "Ukryj zestawy Creator";
      (isExpanded ? creatorDetailsToggle : creatorDetails).scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    });

    document.querySelector("#year").textContent = new Date().getFullYear();

    document.querySelectorAll(".gallery-item img, .spec-photo img").forEach((image) => {
      const markLoaded = () => image.classList.add("loaded");
      if (image.complete) markLoaded();
      else image.addEventListener("load", markLoaded, { once: true });
      image.addEventListener("error", () => {
        image.classList.add("image-error");
        image.alt = "Zdjęcie poglądowe tymczasowo niedostępne";
      }, { once: true });
    });

export {}
