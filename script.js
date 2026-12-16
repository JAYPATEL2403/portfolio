/* =====================================================
   PORTFOLIO JAVASCRIPT
   Fully Responsive + Smooth Animations
===================================================== */


/* =====================================================
   TYPING ANIMATION
===================================================== */

const typingText = document.getElementById("typing-text");

const words = [
    "Aspiring Software Developer",
    "Web Developer",
    "Java Programmer",
    "Python Developer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typingAnimation() {

    // Stop if typing element does not exist
    if (!typingText) return;

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingText.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        // Word completed
        if (charIndex === currentWord.length) {

            deleting = true;

            setTimeout(typingAnimation, 1500);

            return;
        }

    } else {

        typingText.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        // Word deleted
        if (charIndex === 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {
                wordIndex = 0;
            }
        }
    }

    const speed = deleting ? 50 : 100;

    setTimeout(typingAnimation, speed);
}

typingAnimation();


/* =====================================================
   MOBILE MENU
===================================================== */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        // Accessibility
        const isOpen =
            navLinks.classList.contains("active");

        menuBtn.setAttribute(
            "aria-expanded",
            isOpen
        );
    });
}


/* =====================================================
   CLOSE MOBILE MENU WHEN LINK IS CLICKED
===================================================== */

const navItems =
    document.querySelectorAll(".nav-links a");

navItems.forEach(function (link) {

    link.addEventListener("click", function () {

        if (navLinks) {
            navLinks.classList.remove("active");
        }

        if (menuBtn) {
            menuBtn.setAttribute(
                "aria-expanded",
                "false"
            );
        }
    });
});


/* =====================================================
   CLOSE MOBILE MENU WHEN CLICKING OUTSIDE
===================================================== */

document.addEventListener("click", function (event) {

    if (!menuBtn || !navLinks) return;

    const clickedInsideMenu =
        navLinks.contains(event.target);

    const clickedMenuButton =
        menuBtn.contains(event.target);

    if (
        !clickedInsideMenu &&
        !clickedMenuButton
    ) {

        navLinks.classList.remove("active");

        menuBtn.setAttribute(
            "aria-expanded",
            "false"
        );
    }
});


/* =====================================================
   CLOSE MOBILE MENU WHEN SCREEN BECOMES DESKTOP
===================================================== */

window.addEventListener("resize", function () {

    if (!navLinks || !menuBtn) return;

    if (window.innerWidth > 768) {

        navLinks.classList.remove("active");

        menuBtn.setAttribute(
            "aria-expanded",
            "false"
        );
    }
});


/* =====================================================
   SCROLL REVEAL
===================================================== */

const revealElements =
    document.querySelectorAll(".reveal");

const projectCards =
    document.querySelectorAll(".project-card");

const skillCards =
    document.querySelectorAll(".skill-card");

const educationCards =
    document.querySelectorAll(".education-card");

const contactContainer =
    document.querySelector(".contact-container");


function isVisible(element) {

    if (!element) return false;

    const position =
        element.getBoundingClientRect();

    return (
        position.top <
        window.innerHeight - 80
    );
}


function revealOnScroll() {

    /* -----------------------------
       Normal Reveal Elements
    ----------------------------- */

    revealElements.forEach(function (element) {

        if (isVisible(element)) {

            element.classList.add("active");
        }
    });


    /* -----------------------------
       Project Cards
    ----------------------------- */

    projectCards.forEach(function (card, index) {

        if (isVisible(card)) {

            setTimeout(function () {

                card.classList.add("show");

            }, index * 120);
        }
    });


    /* -----------------------------
       Skill Cards
    ----------------------------- */

    skillCards.forEach(function (card, index) {

        if (isVisible(card)) {

            setTimeout(function () {

                card.classList.add("show");

            }, index * 100);
        }
    });


    /* -----------------------------
       Education Cards
    ----------------------------- */

    educationCards.forEach(function (card, index) {

        if (isVisible(card)) {

            setTimeout(function () {

                card.classList.add("show");

            }, index * 120);
        }
    });


    /* -----------------------------
       Contact Section
    ----------------------------- */

    if (
        contactContainer &&
        isVisible(contactContainer)
    ) {

        contactContainer.classList.add("show");
    }
}


/* Run when scrolling */

window.addEventListener(
    "scroll",
    revealOnScroll,
    { passive: true }
);


/* Run when page loads */

revealOnScroll();


/* =====================================================
   SKILL BAR ANIMATION
===================================================== */

const skillProgress =
    document.querySelectorAll(".skill-progress");

let skillsAnimated = false;


function animateSkills() {

    const skillsSection =
        document.getElementById("skills");

    if (!skillsSection) return;

    const sectionTop =
        skillsSection.getBoundingClientRect().top;


    if (
        sectionTop <
        window.innerHeight - 100 &&
        !skillsAnimated
    ) {

        skillProgress.forEach(function (bar, index) {

            const width =
                bar.getAttribute("data-width");

            if (!width) return;

            setTimeout(function () {

                bar.style.width = width;

            }, index * 100);
        });

        skillsAnimated = true;
    }
}


window.addEventListener(
    "scroll",
    animateSkills,
    { passive: true }
);

animateSkills();


/* =====================================================
   SCROLL TO TOP BUTTON
===================================================== */

const topBtn =
    document.getElementById("topBtn");


function updateTopButton() {

    if (!topBtn) return;

    if (window.scrollY > 400) {

        topBtn.classList.add("show");

        topBtn.style.display = "block";

    } else {

        topBtn.classList.remove("show");

        topBtn.style.display = "none";
    }
}


window.addEventListener(
    "scroll",
    updateTopButton,
    { passive: true }
);

updateTopButton();


/* Smooth scroll to top */

if (topBtn) {

    topBtn.addEventListener(
        "click",
        function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }
    );
}



/* =====================================================
   CONTACT FORM - GOOGLE APPS SCRIPT AUTOMATION
===================================================== */

const contactForm = document.getElementById("contactForm");

// Paste your Google Apps Script Web App URL here
const WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbwZedH6oedY0lc7WuiDq8OaMTHHbTHYbZcQI-gyDENNu1apQtTJyd4bergcdhYnEI-THQ/exec";

if (contactForm) {

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        const originalText = submitButton.textContent;

        const formData = new FormData(contactForm);

        const contactData = new URLSearchParams();

        contactData.append("name", formData.get("name"));
        contactData.append("email", formData.get("email"));
        contactData.append("subject", formData.get("subject"));
        contactData.append("message", formData.get("message"));

        try {

            submitButton.disabled = true;
            submitButton.textContent = "Sending...";

            await fetch(WEBHOOK_URL, {
                method: "POST",
                mode: "no-cors",
                body: contactData
            });

            alert(
                "Thank you for contacting me! Your message has been submitted."
            );

            contactForm.reset();

        } catch (error) {

            console.error("Contact form error:", error);

            alert(
                "Sorry! Your message could not be submitted. Please try again."
            );

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = originalText;

        }

    });

}



/* =====================================================
   ESC KEY
   Close mobile menu with keyboard
===================================================== */

document.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Escape") {

            if (navLinks) {
                navLinks.classList.remove("active");
            }

            if (menuBtn) {
                menuBtn.setAttribute(
                    "aria-expanded",
                    "false"
                );
            }
        }
    }
);


/* =====================================================
   HANDLE ORIENTATION CHANGE
===================================================== */

window.addEventListener(
    "orientationchange",
    function () {

        setTimeout(function () {

            revealOnScroll();
            animateSkills();
            updateTopButton();

        }, 300);
    }
);


/* =====================================================
   REDUCED MOTION SUPPORT
   Better accessibility
===================================================== */

const reducedMotion =
    window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


if (reducedMotion.matches) {

    document.documentElement.style.scrollBehavior =
        "auto";
}


/* =====================================================
   PAGE LOAD
===================================================== */

window.addEventListener(
    "load",
    function () {

        revealOnScroll();
        animateSkills();
        updateTopButton();

    }
);
