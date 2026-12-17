// ==============================
// FOOTER FUNCTIONALITY
// ==============================

// Automatically update the copyright year

const footerYear = document.getElementById("footerYear");

if (footerYear) {

    footerYear.textContent = new Date().getFullYear();

}


// BACK TO TOP BUTTON

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    backToTop.addEventListener("click", function() {

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    });

}