
document.addEventListener("DOMContentLoaded", async () => {

    // =====================================
    // CONFIGURATION DES CHEMINS
    // =====================================

    const script = document.querySelector("script[data-base]");

    const basePath = script
        ? script.dataset.base
        : (window.location.pathname.includes("/pages/") ? "../" : "./");

    const currentPage = window.location.pathname
        .split("/")
        .filter(Boolean)
        .pop()
        ?.toLowerCase() || "index.html";

    const isYuumiPage = [
        "competences.html",
        "experiences.html",
        "stagepremiere.html",
        "veille.html"
    ].includes(currentPage);

    const headerContainer = document.getElementById("header");
    const footerContainer = document.getElementById("footer");


    // =====================================
    // CHARGEMENT DU HEADER
    // =====================================

    if (headerContainer) {
        try {
            const headerUrl = basePath + "components/header.html";
            const response = await fetch(headerUrl);

            if (!response.ok) {
                throw new Error(`Erreur HTTP ${response.status}`);
            }

            const html = await response.text();

            if (!html.trim()) {
                throw new Error("Le fichier header.html est vide.");
            }

            headerContainer.innerHTML = html;

            // Correction des chemins des liens
            headerContainer.querySelectorAll("[data-route]").forEach(link => {
                link.href = basePath + link.dataset.route;
            });


            // =====================================
            // INITIALISATION DE LA MASTER BALL
            // =====================================

            const mobileMenu = headerContainer.querySelector(".mobile-menu");
            const masterTrigger = headerContainer.querySelector("#masterTrigger");
            const masterLinks = headerContainer.querySelector("#masterLinks");

            if (mobileMenu && masterTrigger && masterLinks) {

                // État initial : menu fermé
                mobileMenu.classList.remove("open");

                masterLinks.inert = true;
                masterLinks.setAttribute("aria-hidden", "true");

                masterTrigger.setAttribute("aria-expanded", "false");


                // Fonction de fermeture
                const closeMobileMenu = (returnFocus = false) => {

                    mobileMenu.classList.remove("open");

                    masterTrigger.setAttribute("aria-expanded", "false");

                    masterLinks.inert = true;
                    masterLinks.setAttribute("aria-hidden", "true");

                    if (returnFocus) {
                        masterTrigger.focus();
                    }
                };


                // Fonction d'ouverture
                const openMobileMenu = () => {

                    mobileMenu.classList.add("open");

                    masterTrigger.setAttribute("aria-expanded", "true");

                    masterLinks.inert = false;
                    masterLinks.setAttribute("aria-hidden", "false");
                };


                // Ouverture / fermeture avec le bouton
                masterTrigger.addEventListener("click", () => {

                    const isOpen = mobileMenu.classList.contains("open");

                    if (isOpen) {
                        closeMobileMenu();
                    } else {
                        openMobileMenu();
                    }

                });


                // Fermeture avec Échap
                mobileMenu.addEventListener("keydown", event => {

                    if (
                        event.key === "Escape" &&
                        mobileMenu.classList.contains("open")
                    ) {
                        event.preventDefault();
                        closeMobileMenu(true);
                    }

                });


                // Fermeture après sélection d'une page
                masterLinks.querySelectorAll("a").forEach(link => {

                    link.addEventListener("click", () => {
                        closeMobileMenu();
                    });

                });

            }

            console.log("Header chargé correctement.");

        } catch (error) {
            console.error("Erreur lors du chargement du header :", error);
        }
    }


    // =====================================
    // CHARGEMENT DU FOOTER
    // =====================================

    if (footerContainer) {
        try {
            const footerUrl = basePath + "components/footer.html";
            const response = await fetch(footerUrl);

            if (!response.ok) {
                throw new Error(`Erreur HTTP ${response.status}`);
            }

            footerContainer.innerHTML = await response.text();

            // Correction des chemins des liens
            footerContainer.querySelectorAll("[data-route]").forEach(link => {
                link.href = basePath + link.dataset.route;
            });


            // =====================================
            // AFFICHER YUUMI SUR CERTAINES PAGES
            // =====================================

            if (isYuumiPage) {

                const pikachu =
                    footerContainer.querySelector("#footer-pikachu");

                const yuumi =
                    footerContainer.querySelector("#footer-yuumi");

                const characterText =
                    footerContainer.querySelector("#footer-character-text");

                const yuumiImage =
                    footerContainer.querySelector(".yuumi-image");

                if (pikachu) {
                    pikachu.hidden = true;
                    pikachu.style.display = "none";
                }

                if (yuumi) {
                    yuumi.hidden = false;
                    yuumi.style.display = "";
                }

                if (yuumiImage) {
                    yuumiImage.src = basePath + "assets/images/yuumi.png";
                }

                if (characterText) {
                    characterText.textContent =
                        "Miaou ! Un petit coup de patte magique ? ✨";
                }

            }

        } catch (error) {
            console.error("Erreur lors du chargement du footer :", error);
        }
    }

});
