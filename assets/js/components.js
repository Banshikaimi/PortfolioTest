
document.addEventListener("DOMContentLoaded", async () => {

    // =====================================
    // CONFIGURATION DES CHEMINS
    // =====================================

    // Récupérer le chemin de base défini dans index.html
    const script = document.querySelector('script[data-base]');
    const basePath = script
        ? script.dataset.base
        : (window.location.pathname.includes("/pages/") ? "../" : "./");

    // Détecter la page compétences
    const isCompetencesPage =
        window.location.pathname.endsWith("/competences.html");

    const headerContainer = document.getElementById("header");
    const footerContainer = document.getElementById("footer");


    // =====================================
    // CHARGEMENT DU HEADER
    // =====================================

    if (headerContainer) {
        try {
            const response = await fetch(
                basePath + "components/header.html"
            );

            if (!response.ok) {
                throw new Error(`Erreur HTTP ${response.status}`);
            }

            headerContainer.innerHTML = await response.text();

            // Corriger les liens de navigation
            const navigationLinks =
                headerContainer.querySelectorAll("[data-route]");

            navigationLinks.forEach(link => {
                const route = link.dataset.route;
                link.href = basePath + route;
            });

        } catch (error) {
            console.error("Erreur lors du chargement du header :", error);
        }
    }


    // =====================================
    // CHARGEMENT DU FOOTER
    // =====================================

    if (footerContainer) {
        try {
            const response = await fetch(
                basePath + "components/footer.html"
            );

            if (!response.ok) {
                throw new Error(`Erreur HTTP ${response.status}`);
            }

            footerContainer.innerHTML = await response.text();

            // Personnalisation sur la page compétences
            if (isCompetencesPage) {

                const pikachu =
                    document.getElementById("footer-pikachu");

                const yuumi =
                    document.getElementById("footer-yuumi");

                const characterText =
                    document.getElementById("footer-character-text");

                const yuumiImage =
                    document.querySelector(".yuumi-image");

                if (pikachu) {
                    pikachu.hidden = true;
                }

                if (yuumi) {
                    yuumi.hidden = false;
                }

                if (yuumiImage) {
                    yuumiImage.src =
                        basePath + "assets/images/yuumi.png";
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
