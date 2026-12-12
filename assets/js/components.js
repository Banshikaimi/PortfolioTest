
document.addEventListener("DOMContentLoaded", async () => {

    // Déterminer si la page se trouve dans le dossier "pages"
    const isSubPage = window.location.pathname.includes("/pages/");
    const path = isSubPage ? "../" : "";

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
            const response = await fetch(path + "components/header.html");

            if (!response.ok) {
                throw new Error("Impossible de charger le header");
            }

            headerContainer.innerHTML = await response.text();

            // Corriger automatiquement les liens du header
            const navigationLinks =
                headerContainer.querySelectorAll("[data-route]");

            navigationLinks.forEach(link => {
                const route = link.dataset.route;

                link.href = path + route;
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
            const response = await fetch(path + "components/footer.html");

            if (!response.ok) {
                throw new Error("Impossible de charger le footer");
            }

            footerContainer.innerHTML = await response.text();

            // Personnalisation du footer sur la page compétences
            if (isCompetencesPage) {

                const pikachu = document.getElementById("footer-pikachu");
                const yuumi = document.getElementById("footer-yuumi");
                const characterText =
                    document.getElementById("footer-character-text");

                const yuumiImage =
                    document.querySelector(".yuumi-image");

                // Masquer Pikachu
                if (pikachu) {
                    pikachu.hidden = true;
                }

                // Afficher Yuumi
                if (yuumi) {
                    yuumi.hidden = false;
                }

                // Charger l'image de Yuumi
                if (yuumiImage) {
                    yuumiImage.src = path + "assets/images/yuumi.png";
                }

                // Modifier le texte
                if (characterText) {
                    characterText.textContent =
                        "Toi et moi, on va y arriver !";
                }
            }

        } catch (error) {
            console.error("Erreur lors du chargement du footer :", error);
        }
    }

});
