
const buttons = document.querySelectorAll(".primary-btn, .action-btn");

buttons.forEach(function (button) {

    button.addEventListener("click", function () {

        button.style.transform = "scale(0.95)";

        setTimeout(function () {
            button.style.transform = "";
        }, 150);

    });

});

const cards = document.querySelectorAll(
    ".action-card, .feature-card, .step-card"
);

cards.forEach(function (card) {

    card.addEventListener("mouseenter", function () {
        card.style.transform = "translateY(-5px)";
    });

    card.addEventListener("mouseleave", function () {
        card.style.transform = "";
    });

});

const header = document.querySelector(".main-header");

window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {

        header.style.background = "rgba(2, 6, 23, 0.98)";
        header.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.3)";

    } else {

        header.style.background = "rgba(15, 23, 42, 0.95)";
        header.style.boxShadow = "none";

    }

});

const animatedElements = document.querySelectorAll(
    ".action-card, .feature-card, .step-card, .welcome-section"
);

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

}, {
    threshold: 0.1
});


animatedElements.forEach(function (element) {

    element.style.opacity = "0";
    element.style.transform = "translateY(20px)";
    element.style.transition = "0.6s ease";

    observer.observe(element);

});

const year = new Date().getFullYear();

const copyright = document.querySelector(".copyright");

if (copyright) {

    copyright.textContent =
        copyright.textContent.replace("2026", year);

}