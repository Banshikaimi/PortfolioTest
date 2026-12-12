
/* =====================================================
   GESTION DES PALETTES D'ACCESSIBILITÉ
===================================================== */

(() => {
    "use strict";

    const STORAGE_KEY = "portfolio-color-mode";

    const MODES = [
        "normal",
        "protanopie",
        "deuteranopie",
        "tritanopie"
    ];

    let initialized = false;

    function getSavedMode() {
        try {
            const mode = localStorage.getItem(STORAGE_KEY);
            return MODES.includes(mode) ? mode : "normal";
        } catch {
            return "normal";
        }
    }

    function applyMode(mode) {
        const selected = MODES.includes(mode) ? mode : "normal";

        document.documentElement.dataset.colorMode = selected;

        try {
            localStorage.setItem(STORAGE_KEY, selected);
        } catch {
            // Stockage indisponible.
        }

        document.querySelectorAll("[data-color-choice]").forEach(button => {
            const active = button.dataset.colorChoice === selected;

            button.setAttribute("aria-pressed", String(active));

            const check = button.querySelector(".accessibility-check");

            if (check) {
                check.textContent = active ? "✓" : "";
            }
        });
    }

    function closePanel(toggle, panel, returnFocus = false) {
        panel.hidden = true;
        toggle.setAttribute("aria-expanded", "false");

        if (returnFocus) {
            toggle.focus();
        }
    }

    function initializeAccessibility() {
        if (initialized) return;

        const widget = document.querySelector(".accessibility-widget");

        if (!widget) return;

        const toggle = widget.querySelector("#accessibilityToggle");
        const panel = widget.querySelector("#accessibilityPanel");

        if (!toggle || !panel) return;

        initialized = true;

        // Appliquer la palette sauvegardée.
        applyMode(getSavedMode());

        // Ouvrir / fermer le panneau.
        toggle.addEventListener("click", () => {
            const opening = panel.hidden;

            panel.hidden = !opening;
            toggle.setAttribute("aria-expanded", String(opening));
        });

        // Choisir une palette.
        widget.querySelectorAll("[data-color-choice]").forEach(button => {
            button.addEventListener("click", () => {
                applyMode(button.dataset.colorChoice);

                closePanel(toggle, panel);
                toggle.focus();
            });
        });

        // Fermer en cliquant ailleurs.
        document.addEventListener("click", event => {
            if (!widget.contains(event.target) && !panel.hidden) {
                closePanel(toggle, panel);
            }
        });

        // Fermer avec Échap.
        document.addEventListener("keydown", event => {
            if (event.key === "Escape" && !panel.hidden) {
                closePanel(toggle, panel, true);
            }
        });
    }

    // Appliquer immédiatement les couleurs.
    applyMode(getSavedMode());

    // Attendre que le header soit injecté.
    const headerContainer = document.getElementById("header");

    if (headerContainer) {
        const observer = new MutationObserver(() => {
            if (headerContainer.querySelector("#accessibilityToggle")) {
                initializeAccessibility();
                observer.disconnect();
            }
        });

        observer.observe(headerContainer, {
            childList: true,
            subtree: true
        });
    } else {
        initializeAccessibility();
    }

})();
