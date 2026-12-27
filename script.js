
/* =========================================
   CODE 2027 - PRESENTATION CONTROLLER
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // ELEMENTS
    // =====================================

    const slides = Array.from(document.querySelectorAll(".slide"));

    const nextButton = document.getElementById("nextButton");
    const backButton = document.getElementById("backButton");
    const pageIndicator = document.getElementById("pageIndicator");

    const coverNextButtons = document.querySelectorAll("[data-next]");

    const STORAGE_KEY = "code2027InvitationSlide";

    // =====================================
    // INITIAL SLIDE
    // =====================================

    let savedSlide = Number(localStorage.getItem(STORAGE_KEY));

    let currentSlide = Number.isInteger(savedSlide) &&
        savedSlide >= 0 &&
        savedSlide < slides.length
        ? savedSlide
        : 0;


// =====================================
// GOLD PARTICLE GENERATOR
// =====================================

function createParticles() {

    const particleContainer = document.getElementById("particles");

    if (!particleContainer) return;

    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {

        const particle = document.createElement("span");

        particle.classList.add("particle");

        particle.style.left = `${Math.random() * 100}%`;

        particle.style.setProperty(
            "--particle-size",
            `${2 + Math.random() * 4}px`
        );

        particle.style.setProperty(
            "--particle-duration",
            `${7 + Math.random() * 9}s`
        );

        particle.style.setProperty(
            "--particle-delay",
            `${Math.random() * 10}s`
        );

        particle.style.setProperty(
            "--particle-drift",
            `${-50 + Math.random() * 100}px`
        );

        particleContainer.appendChild(particle);

    }

}

createParticles();

    // =====================================
    // SHOW SLIDE
    // =====================================

    function showSlide(index) {

        if (index < 0 || index >= slides.length) {
            return;
        }

        currentSlide = index;

        slides.forEach((slide, i) => {

            slide.classList.remove("active");

            if (i === currentSlide) {

                // Restart slide animations
                void slide.offsetWidth;

                slide.classList.add("active");
            }

        });

        // Update navigation buttons
        backButton.disabled = currentSlide === 0;

        nextButton.disabled = currentSlide === slides.length - 1;

        // Update page indicator
        pageIndicator.textContent =
            `${String(currentSlide + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;

        // Update slide number
        slides.forEach((slide, i) => {

            const number = slide.querySelector(".slide-number");

            if (number) {
                number.textContent = String(i + 1).padStart(2, "0");
            }

        });

        // Save current position
        localStorage.setItem(STORAGE_KEY, currentSlide);

    }

    // =====================================
    // NEXT SLIDE
    // =====================================

    function nextSlide() {

        if (currentSlide < slides.length - 1) {
            showSlide(currentSlide + 1);
        }

    }

    // =====================================
    // PREVIOUS SLIDE
    // =====================================

    function previousSlide() {

        if (currentSlide > 0) {
            showSlide(currentSlide - 1);
        }

    }

    // =====================================
    // BUTTON EVENTS
    // =====================================

    nextButton.addEventListener("click", nextSlide);

    backButton.addEventListener("click", previousSlide);

    coverNextButtons.forEach(button => {

        button.addEventListener("click", nextSlide);

    });

    // =====================================
    // KEYBOARD NAVIGATION
    // =====================================

    document.addEventListener("keydown", event => {

        // Avoid interfering with browser shortcuts
        if (event.altKey || event.ctrlKey || event.metaKey) {
            return;
        }

        if (event.key === "ArrowRight") {
            nextSlide();
        }

        if (event.key === "ArrowLeft") {
            previousSlide();
        }

    });

    // =====================================
    // INITIALIZE PRESENTATION
    // =====================================

    if (slides.length === 0) {
        console.error("No presentation slides found.");
        return;
    }

    if (!nextButton || !backButton || !pageIndicator) {
        console.error("Presentation navigation elements are missing.");
        return;
    }

    showSlide(currentSlide);

    console.log("CODE 2027 Invitation Presentation Loaded Successfully.");

});
