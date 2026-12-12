
(() => {
    "use strict";

    const STORAGE_KEY = "portfolio-vision-settings";

    const DEFAULT_SETTINGS = {
        contrast: "normal",
        fontSize: "100",
        spacing: false,
        readableFont: false,
        focus: false,
        reduceMotion: false
    };

    const OPTION_MAP = {
        "spacing": "spacing",
        "readable-font": "readableFont",
        "focus": "focus",
        "reduce-motion": "reduceMotion"
    };

    let initialized = false;

    /* =========================================
       CHARGEMENT DES PRÉFÉRENCES
    ========================================= */

    function loadSettings() {
        try {
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

            return {
                ...DEFAULT_SETTINGS,
                ...(saved && typeof saved === "object" ? saved : {})
            };
        } catch {
            return { ...DEFAULT_SETTINGS };
        }
    }

    let settings = loadSettings();

    function saveSettings() {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(settings)
            );
        } catch {
            // Stockage indisponible.
        }
    }

    /* =========================================
       AGRANDISSEMENT DU TEXTE
    ========================================= */

    function applyFontSize() {
        const scale = Number(settings.fontSize) / 100;

        const elements = document.querySelectorAll(
            "body *:not(script):not(style):not(svg):not(path)"
        );

        // Première passe : mémoriser les tailles originales.
        // On le fait avant toute modification pour éviter
        // de récupérer des tailles déjà agrandies.

        elements.forEach(element => {
            if (!element.dataset.visionOriginalFontSize) {
                const originalSize = window.getComputedStyle(element).fontSize;

                element.dataset.visionOriginalFontSize =
                    parseFloat(originalSize);
            }
        });

        // Deuxième passe : appliquer le coefficient.

        elements.forEach(element => {
            const originalSize = Number(
                element.dataset.visionOriginalFontSize
            );

            if (!Number.isFinite(originalSize)) return;

            element.style.setProperty(
                "font-size",
                `${originalSize * scale}px`,
                "important"
            );
        });
    }

    /* =========================================
       APPLICATION DES RÉGLAGES
    ========================================= */

    function applySettings() {
        const root = document.documentElement;

        root.dataset.visionContrast = settings.contrast;
        root.dataset.visionFont = settings.fontSize;

        root.classList.toggle(
            "vision-spacing",
            settings.spacing
        );

        root.classList.toggle(
            "vision-readable-font",
            settings.readableFont
        );

        root.classList.toggle(
            "vision-focus",
            settings.focus
        );

        root.classList.toggle(
            "vision-reduce-motion",
            settings.reduceMotion
        );

        applyFontSize();
        updateButtons();
    }

    /* =========================================
       MISE À JOUR DES BOUTONS
    ========================================= */

    function updateButtons() {
        document.querySelectorAll("[data-vision-contrast]").forEach(button => {
            button.setAttribute(
                "aria-pressed",
                String(
                    button.dataset.visionContrast === settings.contrast
                )
            );
        });

        document.querySelectorAll("[data-vision-font]").forEach(button => {
            button.setAttribute(
                "aria-pressed",
                String(
                    button.dataset.visionFont === settings.fontSize
                )
            );
        });

        document.querySelectorAll("[data-vision-toggle]").forEach(button => {
            const option = OPTION_MAP[button.dataset.visionToggle];

            if (!option) return;

            button.setAttribute(
                "aria-pressed",
                String(settings[option])
            );
        });
    }

    /* =========================================
       RÉINITIALISATION
    ========================================= */

    function resetSettings() {
        settings = { ...DEFAULT_SETTINGS };

        saveSettings();
        applySettings();
    }

    /* =========================================
       FERMETURE DU MENU
    ========================================= */

    function closePanel() {
        const panel = document.getElementById("visionPanel");
        const toggle = document.getElementById("visionToggle");

        if (!panel || !toggle) return;

        panel.hidden = true;

        toggle.setAttribute("aria-expanded", "false");
    }

    /* =========================================
       INITIALISATION DU MENU
    ========================================= */

    function initializeVision() {
        if (initialized) return;

        const widget = document.querySelector(".vision-widget");

        if (!widget) return;

        const toggle = widget.querySelector("#visionToggle");
        const panel = widget.querySelector("#visionPanel");
        const reset = widget.querySelector("#visionReset");

        if (!toggle || !panel || !reset) return;

        initialized = true;

        applySettings();

        /* Ouverture du menu */

        toggle.addEventListener("click", () => {
            const opening = panel.hidden;

            panel.hidden = !opening;

            toggle.setAttribute(
                "aria-expanded",
                String(opening)
            );
        });

        /* Contraste */

        widget.querySelectorAll("[data-vision-contrast]").forEach(button => {
            button.addEventListener("click", () => {
                settings.contrast = button.dataset.visionContrast;

                saveSettings();
                applySettings();
            });
        });

        /* Taille du texte */

        widget.querySelectorAll("[data-vision-font]").forEach(button => {
            button.addEventListener("click", () => {
                settings.fontSize = button.dataset.visionFont;

                saveSettings();
                applySettings();
            });
        });

        /* Options activables */

        widget.querySelectorAll("[data-vision-toggle]").forEach(button => {
            button.addEventListener("click", () => {
                const option = OPTION_MAP[button.dataset.visionToggle];

                if (!option) return;

                settings[option] = !settings[option];

                saveSettings();
                applySettings();
            });
        });

        /* Réinitialisation */

        reset.addEventListener("click", resetSettings);

        /* Fermeture en cliquant ailleurs */

        document.addEventListener("click", event => {
            if (!widget.contains(event.target)) {
                closePanel();
            }
        });

        /* Fermeture avec Échap */

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                closePanel();
            }
        });
    }

    /* =========================================
       CHARGEMENT INITIAL
    ========================================= */

    applySettings();

    // Le header est chargé dynamiquement par components.js.

    const headerContainer = document.getElementById("header");

    if (headerContainer) {
        const observer = new MutationObserver(() => {
            if (headerContainer.querySelector("#visionToggle")) {
                initializeVision();
                observer.disconnect();
            }
        });

        observer.observe(headerContainer, {
            childList: true,
            subtree: true
        });
    } else {
        initializeVision();
    }

})();
