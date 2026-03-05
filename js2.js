/* ===============================
   Preloader
================================ */
window.addEventListener('load', () => {
    setTimeout(() => {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            preloader.classList.add('fade-out');

            // remove from DOM after animation
            setTimeout(() => {
                preloader.remove();
            }, 600);
        }
    }, 1000);
});

window.addEventListener("load", () => {
    const elements = document.querySelectorAll(
        ".hero-small, .hero-title, .hero-sub, .hero-btn"
    );

    elements.forEach((el, index) => {
        setTimeout(() => {
            el.style.transition = "opacity 0.8s ease, transform 0.8s ease";
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }, index * 200);

        el.style.transform = "translateY(20px)";
    });
});

let index = 0;
const textElement = document.getElementById("changing-text");

function changeText() {
    textElement.style.opacity = 0;
    textElement.style.transform = "scale(0.6)";

    setTimeout(() => {
        textElement.textContent = texts[index];
        textElement.style.opacity = 1;
        textElement.style.transform = "scale(1)";

        index = (index + 1) % texts.length;
    }, 500);
}

changeText();
setInterval(changeText, 2500);



/* ===============================
   Mobile Menu Toggle
================================ */
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}


/* ===============================
   Scroll Progress Line Animation
================================ */
const features = document.querySelectorAll('.feature');

window.addEventListener('scroll', () => {
    const viewHeight = window.innerHeight;

    features.forEach(feature => {
        const line = feature.querySelector('.line');
        if (!line) return;

        const rect = feature.getBoundingClientRect();

        if (rect.top < viewHeight * 0.7) {
            feature.classList.add('active-section');

            const progress =
                ((viewHeight * 0.7 - rect.top) / rect.height) * 100;

            line.style.backgroundSize =
                `100% ${Math.min(progress, 100)}%`;
        }
    });
});