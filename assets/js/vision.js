
/* =====================================================
   GESTION DE L'ACCESSIBILITÉ : VISION
===================================================== */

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

    const FONT_SIZES = ["100", "125", "150"];
    const CONTRAST_MODES = ["normal", "high"];

    let initialized = false;

    /* =========================================
       CHARGEMENT DES PRÉFÉRENCES
    ========================================= */

    function loadSettings() {
        try {
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

            if (!saved || typeof saved !== "object") {
                return { ...DEFAULT_SETTINGS };
            }

            return {
                contrast: CONTRAST_MODES.includes(saved.contrast)
                    ? saved.contrast
                    : DEFAULT_SETTINGS.contrast,

                fontSize: FONT_SIZES.includes(String(saved.fontSize))
                    ? String(saved.fontSize)
                    : DEFAULT_SETTINGS.fontSize,

                spacing: saved.spacing === true,
                readableFont: saved.readableFont === true,
                focus: saved.focus === true,
                reduceMotion: saved.reduceMotion === true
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
            "h1, h2, h3, h4, h5, h6, p, a, button, label, li, " +
            "small, strong, em, span, td, th, blockquote, figcaption, legend"
        );

        elements.forEach(element => {

            // Conserver la taille initiale une seule fois.
            if (!element.dataset.visionOriginalFontSize) {
                const originalSize =
                    window.getComputedStyle(element).fontSize;

                element.dataset.visionOriginalFontSize =
                    parseFloat(originalSize);
            }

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

    function closePanel(returnFocus = false) {
        const panel = document.getElementById("visionPanel");
        const toggle = document.getElementById("visionToggle");

        if (!panel || !toggle || panel.hidden) return;

        panel.hidden = true;

        toggle.setAttribute("aria-expanded", "false");

        // Rendre le focus au bouton après Échap.
        if (returnFocus) {
            toggle.focus();
        }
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

        // Appliquer les préférences sauvegardées.
        applySettings();

        // État initial du panneau.
        panel.hidden = true;
        toggle.setAttribute("aria-expanded", "false");

        /* OUVERTURE / FERMETURE */

        toggle.addEventListener("click", () => {
            const opening = panel.hidden;

            panel.hidden = !opening;

            toggle.setAttribute(
                "aria-expanded",
                String(opening)
            );
        });

        /* CONTRASTE */

        widget.querySelectorAll("[data-vision-contrast]").forEach(button => {
            button.addEventListener("click", () => {
                settings.contrast = button.dataset.visionContrast;

                saveSettings();
                applySettings();
            });
        });

        /* TAILLE DU TEXTE */

        widget.querySelectorAll("[data-vision-font]").forEach(button => {
            button.addEventListener("click", () => {
                settings.fontSize = button.dataset.visionFont;

                saveSettings();
                applySettings();
            });
        });

        /* OPTIONS ACTIVABLES */

        widget.querySelectorAll("[data-vision-toggle]").forEach(button => {
            button.addEventListener("click", () => {
                const option = OPTION_MAP[button.dataset.visionToggle];

                if (!option) return;

                settings[option] = !settings[option];

                saveSettings();
                applySettings();
            });
        });

        /* RÉINITIALISATION */

        reset.addEventListener("click", () => {
            resetSettings();
        });

        /* FERMETURE EN CLIQUANT AILLEURS */

        document.addEventListener("click", event => {
            if (!widget.contains(event.target)) {
                closePanel();
            }
        });

        /* FERMETURE AVEC ÉCHAP */

        document.addEventListener("keydown", event => {
            if (event.key === "Escape" && !panel.hidden) {
                closePanel(true);
            }
        });
    }

    /* =========================================
       CHARGEMENT INITIAL
    ========================================= */

    applySettings();

    // Le header est chargé dynamiquement.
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
