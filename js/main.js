
// TYPING EFFECT

const typingText = document.getElementById("typing-text");

const message = "I'm a Game Programming Student.";
let index = 0;

function typeMessage() {
    if (index < message.length) {
        typingText.textContent += message[index];
        index++;
        setTimeout(typeMessage, 65);
    }
}

if (window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches) {
    typingText.textContent = message;
} else {
    typeMessage();
}


// ACTIVE NAVIGATION

const links = document.querySelectorAll(".nav-links a");

function updateNavigation() {
    const position = window.scrollY + 150;

    links.forEach(link => {
        const section = document.querySelector(
            link.getAttribute("href")
        );

        if (!section) return;

        const start = section.offsetTop;
        const end = start + section.offsetHeight;

        link.classList.toggle(
            "active",
            position >= start && position < end
        );
    });
}

window.addEventListener("scroll", updateNavigation);
updateNavigation();
