
document.addEventListener("DOMContentLoaded", () => {

    /* =========================================
       1. ANIMATION DU RESEAU NUMERIQUE
    ========================================= */

    const canvas = document.querySelector(".contact-network-canvas");
    const hero = document.querySelector(".contact-hero");

    if (canvas && hero) {

        const ctx = canvas.getContext("2d");

        if (ctx) {

            const reduceMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

            let width = 0;
            let height = 0;
            let particles = [];
            let animationId = null;

            const mouse = {
                x: -1000,
                y: -1000,
                active: false
            };

            const connectionDistance = 145;
            const interactionRadius = 150;

            const colors = [
                "135, 61, 181",
                "215, 138, 255",
                "237, 75, 155",
                "85, 200, 232"
            ];

            function getParticleCount() {
                return window.innerWidth < 768 ? 45 : 85;
            }


            // Dimensions du canvas
            function resizeCanvas() {

                const rect = hero.getBoundingClientRect();

                const dpr = Math.min(
                    window.devicePixelRatio || 1,
                    2
                );

                width = rect.width;
                height = rect.height;

                canvas.width = Math.round(width * dpr);
                canvas.height = Math.round(height * dpr);

                canvas.style.width = width + "px";
                canvas.style.height = height + "px";

                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

                createParticles();
                drawNetwork(0);
            }


            // Création des points lumineux
            function createParticles() {

                particles = [];

                const count = getParticleCount();

                for (let i = 0; i < count; i++) {

                    const x = Math.random() * width;
                    const y = Math.random() * height;

                    particles.push({

                        x: x,
                        y: y,

                        baseX: x,
                        baseY: y,

                        vx: 0,
                        vy: 0,

                        radius: Math.random() * 1.8 + 1,

                        color: colors[
                            Math.floor(Math.random() * colors.length)
                        ],

                        phase: Math.random() * Math.PI * 2

                    });

                }

            }


            // Position de la souris
            hero.addEventListener("pointermove", (event) => {

                const rect = hero.getBoundingClientRect();

                mouse.x = event.clientX - rect.left;
                mouse.y = event.clientY - rect.top;

                mouse.active = true;

            });


            // Sortie de la souris
            hero.addEventListener("pointerleave", () => {

                mouse.active = false;

            });


            // Déplacement des points
            function updateParticles(time) {

                const elapsed = time * 0.00035;

                particles.forEach((particle) => {

                    // Léger mouvement naturel
                    const targetX =
                        particle.baseX +
                        Math.sin(elapsed + particle.phase) * 5;

                    const targetY =
                        particle.baseY +
                        Math.cos(elapsed + particle.phase) * 5;


                    // Force de retour
                    let forceX = (targetX - particle.x) * 0.012;
                    let forceY = (targetY - particle.y) * 0.012;


                    // Réaction à la souris
                    if (mouse.active) {

                        const dx = particle.x - mouse.x;
                        const dy = particle.y - mouse.y;

                        const distance = Math.sqrt(
                            dx * dx + dy * dy
                        );

                        if (
                            distance < interactionRadius &&
                            distance > 0
                        ) {

                            const strength =
                                (interactionRadius - distance) /
                                interactionRadius;

                            const force = strength * 1.8;

                            forceX += (dx / distance) * force;
                            forceY += (dy / distance) * force;

                        }

                    }


                    // Physique du mouvement
                    particle.vx += forceX;
                    particle.vy += forceY;

                    // Amortissement
                    particle.vx *= 0.88;
                    particle.vy *= 0.88;

                    particle.x += particle.vx;
                    particle.y += particle.vy;

                });

            }


            // Dessin des connexions entre les points
            function drawConnections() {

                for (let i = 0; i < particles.length; i++) {

                    for (let j = i + 1; j < particles.length; j++) {

                        const p1 = particles[i];
                        const p2 = particles[j];

                        const dx = p1.x - p2.x;
                        const dy = p1.y - p2.y;

                        const distance = Math.sqrt(
                            dx * dx + dy * dy
                        );

                        if (distance < connectionDistance) {

                            const opacity =
                                (1 - distance / connectionDistance) * 0.45;

                            ctx.beginPath();

                            ctx.moveTo(p1.x, p1.y);
                            ctx.lineTo(p2.x, p2.y);

                            ctx.strokeStyle =
                                `rgba(${p1.color}, ${opacity})`;

                            ctx.lineWidth = 0.8;

                            ctx.stroke();

                        }

                    }

                }

            }


            // Dessin des points lumineux
            function drawParticles() {

                particles.forEach((particle) => {

                    ctx.beginPath();

                    ctx.arc(
                        particle.x,
                        particle.y,
                        particle.radius,
                        0,
                        Math.PI * 2
                    );

                    ctx.fillStyle =
                        `rgba(${particle.color}, 0.9)`;

                    ctx.shadowBlur = 12;

                    ctx.shadowColor =
                        `rgba(${particle.color}, 0.8)`;

                    ctx.fill();

                    ctx.shadowBlur = 0;

                });

            }


            // Dessin complet du réseau
            function drawNetwork(time) {

                ctx.clearRect(0, 0, width, height);

                if (!reduceMotion) {
                    updateParticles(time);
                }

                drawConnections();
                drawParticles();

            }


            // Boucle d'animation
            function animate(time = 0) {

                drawNetwork(time);

                if (!reduceMotion && !document.hidden) {

                    animationId = requestAnimationFrame(animate);

                }

            }


            // Initialisation
            resizeCanvas();
            animate();


            // Redimensionnement de la fenêtre
            window.addEventListener("resize", () => {

                resizeCanvas();

            });


            // Gestion de la visibilité de l'onglet
            document.addEventListener("visibilitychange", () => {

                if (document.hidden) {

                    if (animationId !== null) {
                        cancelAnimationFrame(animationId);
                        animationId = null;
                    }

                } else if (!reduceMotion) {

                    if (animationId === null) {
                        animate();
                    }

                }

            });

        }

    }


    /* =========================================
       2. FORMULAIRE DE CONTACT
    ========================================= */

    const contactForm = document.getElementById("contactForm");

    const statusMessage = document.getElementById(
        "contact-form-status"
    );

    if (contactForm) {

        contactForm.addEventListener("submit", (event) => {

            event.preventDefault();

            const name = document.getElementById(
                "contact-name"
            ).value.trim();

            const email = document.getElementById(
                "contact-email"
            ).value.trim();

            const subject = document.getElementById(
                "contact-subject"
            ).value.trim();

            const message = document.getElementById(
                "contact-message"
            ).value.trim();


            // Vérification des champs
            if (!name || !email || !subject || !message) {

                statusMessage.textContent =
                    "Veuillez remplir tous les champs.";

                return;

            }


            // Adresse de destination à personnaliser
            const recipient = "tonadresse@email.com";


            // Préparation du message
            const mailSubject = encodeURIComponent(subject);

            const mailBody = encodeURIComponent(
                "Bonjour,\n\n" +
                message +
                "\n\nCordialement,\n" +
                name +
                "\nAdresse e-mail : " +
                email
            );


            // Ouverture du logiciel de messagerie
            const mailtoLink =
                `mailto:${recipient}?subject=${mailSubject}&body=${mailBody}`;

            window.location.href = mailtoLink;


            statusMessage.textContent =
                "Votre logiciel de messagerie va s'ouvrir avec votre message prérempli.";

        });

    }

});
