
/* =================================
   1. NAVBAR ACTIVE SECTION
================================= */

const sections = document.querySelectorAll(
    "#home, #story, #menu, #sweet, #drinks, #contact"
);

const navLinks = document.querySelectorAll(".navbar nav a");

window.addEventListener("scroll", function() {

    let currentSection = "";

    sections.forEach(function(section) {

        if (window.scrollY >= section.offsetTop - 150) {
            currentSection = section.id;
        }

    });

    navLinks.forEach(function(link) {

        link.classList.remove("active");

        const linkSection = link.getAttribute("href");

        if (
            (currentSection === "sweet" || currentSection === "drinks") &&
            linkSection === "#menu"
        ) {
            link.classList.add("active");
        }
        else if (linkSection === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});


/* =================================
   2. CONTACT FORM
================================= */

const contactForm = document.querySelector(".contact-form form");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        alert("Message Sent Successfully! ❤️");

        contactForm.reset();

    });

}


/* =================================
   3. SCROLL REVEAL ANIMATION
================================= */

const revealStyle = document.createElement("style");

revealStyle.textContent = `
    .reveal {
        opacity: 0 !important;
        transform: translateY(60px) !important;
        transition: opacity 1s ease, transform 1s ease !important;
    }

    .reveal.show {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;

document.head.appendChild(revealStyle);

const revealElements = document.querySelectorAll(
    ".category-card, .product-card, .bottom-cards, .sweet-message"
);

const revealObserver = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        } else {

            entry.target.classList.remove("show");

        }

    });

}, {
    threshold: 0.10
});

revealElements.forEach(function(element) {

    element.classList.add("reveal");

    revealObserver.observe(element);

});


/* =================================
   4. FOOD IMAGE LIGHTBOX
================================= */

const lightbox = document.createElement("div");

lightbox.style.cssText = `
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.85);
    display: none;
    justify-content: center;
    align-items: center;
    z-index: 2000;
    padding: 20px;
    cursor: zoom-out;
`;

const enlargedImage = document.createElement("img");

enlargedImage.style.cssText = `
    max-width: 90%;
    max-height: 85vh;
    object-fit: contain;
    border-radius: 15px;
    box-shadow: 0 5px 25px rgba(0,0,0,0.4);
`;

lightbox.appendChild(enlargedImage);

document.body.appendChild(lightbox);

document.querySelectorAll(
    ".product-card .product-image img"
).forEach(function(img) {

    // Do not enlarge images that are inside links
    if (img.closest("a")) {
        return;
    }

    img.style.cursor = "zoom-in";

    img.addEventListener("click", function(event) {

        event.preventDefault();

        enlargedImage.src = img.src;
        enlargedImage.alt = img.alt;

        lightbox.style.display = "flex";

    });

});

lightbox.addEventListener("click", function() {

    lightbox.style.display = "none";

    enlargedImage.src = "";

});

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        lightbox.style.display = "none";

        enlargedImage.src = "";

    }

});
