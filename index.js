
/* ==========================================
   1. TYPING ANIMATION
========================================== */

const typingText = document.getElementById("typing-text");

const professions = [
    "Web Developer",
    "Machine Learning Enthusiast",
    "Video Editor",
    "Trading Enthusiast"
];

let professionIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {

    if (!typingText) return;

    const currentProfession = professions[professionIndex];

    if (!deleting) {
        typingText.textContent =
            currentProfession.substring(0, characterIndex + 1);

        characterIndex++;

        if (characterIndex === currentProfession.length) {
            deleting = true;

            setTimeout(typeEffect, 1500);
            return;
        }

    } else {

        typingText.textContent =
            currentProfession.substring(0, characterIndex - 1);

        characterIndex--;

        if (characterIndex === 0) {
            deleting = false;

            professionIndex =
                (professionIndex + 1) % professions.length;
        }
    }

    setTimeout(typeEffect, deleting ? 50 : 100);
}

typeEffect();


/* ==========================================
   2. MOBILE NAVIGATION MENU
========================================== */

const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", () => {

        navbar.classList.toggle("active");
        menuToggle.classList.toggle("active");

        const isOpen = navbar.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

    // Close menu when clicking a navigation link

    navbar.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navbar.classList.remove("active");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        });

    });
}


/* ==========================================
   3. SCROLL REVEAL ANIMATION
========================================== */

const revealElements = document.querySelectorAll(
    ".home-content, .home-image, .floating-card"
);

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach(element => {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

}


/* ==========================================
   4. ACTIVE NAVIGATION LINK
========================================== */

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(nav => {
            nav.classList.remove("active");
        });

        link.classList.add("active");

    });

});


/* ==========================================
   5. FLOATING CARD INTERACTION
========================================== */

const floatingCards = document.querySelectorAll(".floating-card");

floatingCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-10px) scale(1.05)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "";

    });

});


/* ==========================================
   6. BACK TO TOP BUTTON
========================================== */

const backToTop = document.createElement("button");

backToTop.innerHTML = "&#8593;";
backToTop.className = "back-to-top";
backToTop.setAttribute("aria-label", "Back to top");

document.body.appendChild(backToTop);

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* ==========================================
   7. CURRENT YEAR (OPTIONAL)
========================================== */

console.log("Portfolio website JavaScript loaded successfully!");
