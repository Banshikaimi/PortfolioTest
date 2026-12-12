document.addEventListener("DOMContentLoaded", async () => {

    // =====================================
    // CONFIGURATION DES CHEMINS
    // =====================================

    const script = document.querySelector('script[data-base]');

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

            console.log("Chargement du header :", headerUrl);

            const response = await fetch(headerUrl);

            if (!response.ok) {
                throw new Error(`Erreur HTTP ${response.status}`);
            }

            const html = await response.text();

            if (!html.trim()) {
                throw new Error("Le fichier header.html est vide.");
            }

            headerContainer.innerHTML = html;

            // Corriger les liens de navigation
            const navigationLinks =
                headerContainer.querySelectorAll("[data-route]");

            navigationLinks.forEach(link => {
                link.href = basePath + link.dataset.route;
            });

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

            // Corriger les liens du footer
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