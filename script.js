// Scroll Animation
console.log("My JavaScript is Running!");
const revealElements = document.querySelectorAll(
    "#about, #skills, #projects, #contact"
);

revealElements.forEach(function(element) {
    element.classList.add("reveal");
});

function revealOnScroll() {
    revealElements.forEach(function(element) {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            element.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();