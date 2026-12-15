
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



// SKILLS FILTER SYSTEM

const filterButtons = document.querySelectorAll(".filter-btn");
const skillCards = document.querySelectorAll(".skill-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Get selected category
        const selectedFilter = button.dataset.filter;

        // Update active button
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        // Show or hide skill cards
        skillCards.forEach(card => {

            const category = card.dataset.category;

            if (
                selectedFilter === "all" ||
                selectedFilter === category
            ) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }

        });

    });

});


// ==============================
// PROJECT FILTER AND SEARCH
// ==============================

const projectFilterButtons =
    document.querySelectorAll(".project-filter-btn");

const projectItems =
    document.querySelectorAll(".project-item");

const projectSearch =
    document.getElementById("projectSearch");

const noProjects =
    document.getElementById("noProjects");

let selectedProjectCategory = "all";


// FUNCTION TO FILTER PROJECTS

function filterProjects() {

    const searchText =
        projectSearch.value.toLowerCase().trim();

    let visibleProjects = 0;

    projectItems.forEach(project => {

        const category = project.dataset.category;

        const title = project
            .querySelector("h3")
            .textContent
            .toLowerCase();

        const matchesCategory =
            selectedProjectCategory === "all" ||
            selectedProjectCategory === category;

        const matchesSearch =
            title.includes(searchText);

        if (matchesCategory && matchesSearch) {

            project.classList.remove("hidden");
            visibleProjects++;

        } else {

            project.classList.add("hidden");

        }

    });

    noProjects.hidden = visibleProjects !== 0;
}


// CATEGORY BUTTONS

projectFilterButtons.forEach(button => {

    button.addEventListener("click", () => {

        selectedProjectCategory =
            button.dataset.filter;

        projectFilterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        filterProjects();

    });

});


// SEARCH INPUT

projectSearch.addEventListener("input", filterProjects);



// ==============================
// UNITY PROJECT IMAGE GALLERY
// ==============================

const unityMainImage =
    document.getElementById("unityMainImage");

const unityThumbnails =
    document.querySelectorAll(".gallery-thumbnail");


unityThumbnails.forEach(thumbnail => {

    thumbnail.addEventListener("click", () => {

        // Get the clicked thumbnail image

        const selectedImage =
            thumbnail.querySelector("img");


        // Change the main image

        unityMainImage.src = selectedImage.src;
        unityMainImage.alt = selectedImage.alt;


        // Remove active class from all thumbnails

        unityThumbnails.forEach(item => {
            item.classList.remove("active");
        });


        // Highlight selected thumbnail

        thumbnail.classList.add("active");


        // Restart the fade animation

        unityMainImage.classList.remove("gallery-fade");

        void unityMainImage.offsetWidth;

        unityMainImage.classList.add("gallery-fade");

    });

});

