
// ==============================
// CONTACT FORM VALIDATION
// ==============================

// GET HTML ELEMENTS

const contactForm = document.getElementById("contactForm");

const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const subject = document.getElementById("subject");
const message = document.getElementById("message");

const formStatus = document.getElementById("formStatus");


// ==============================
// DISPLAY AN ERROR
// ==============================

function showError(input, errorId, errorMessage) {

    const error = document.getElementById(errorId);

    error.textContent = errorMessage;

    input.classList.add("invalid");
    input.classList.remove("valid");

    input.setAttribute("aria-invalid", "true");

}


// ==============================
// DISPLAY A VALID INPUT
// ==============================

function showValid(input, errorId) {

    const error = document.getElementById(errorId);

    error.textContent = "";

    input.classList.remove("invalid");
    input.classList.add("valid");

    input.setAttribute("aria-invalid", "false");

}


// ==============================
// VALIDATE EMAIL FORMAT
// ==============================

function isValidEmail(emailValue) {

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(emailValue);

}


// ==============================
// VALIDATE THE FORM
// ==============================

function validateForm() {

    let isValid = true;

    // VALIDATE NAME

    if (fullName.value.trim() === "") {

        showError(
            fullName,
            "nameError",
            "Please enter your full name."
        );

        isValid = false;

    } else {

        showValid(fullName, "nameError");

    }


    // VALIDATE EMAIL

    if (email.value.trim() === "") {

        showError(
            email,
            "emailError",
            "Please enter your email address."
        );

        isValid = false;

    } else if (!isValidEmail(email.value.trim())) {

        showError(
            email,
            "emailError",
            "Please enter a valid email address."
        );

        isValid = false;

    } else {

        showValid(email, "emailError");

    }


    // VALIDATE SUBJECT

    if (subject.value.trim() === "") {

        showError(
            subject,
            "subjectError",
            "Please enter a subject."
        );

        isValid = false;

    } else {

        showValid(subject, "subjectError");

    }


    // VALIDATE MESSAGE

    if (message.value.trim() === "") {

        showError(
            message,
            "messageError",
            "Please enter your message."
        );

        isValid = false;

    } else if (message.value.trim().length < 10) {

        showError(
            message,
            "messageError",
            "Your message must contain at least 10 characters."
        );

        isValid = false;

    } else {

        showValid(message, "messageError");

    }

    return isValid;

}


// ==============================
// FORM SUBMISSION EVENT
// ==============================

contactForm.addEventListener("submit", function(event) {

    // Prevent the page from refreshing

    event.preventDefault();

    formStatus.className = "";

    // Check if all fields are valid

    if (validateForm()) {

        formStatus.textContent =
            "Thank you! Your form was validated successfully. " +
            "This is a demonstration; no email was sent.";

        formStatus.classList.add("success");

        // Clear the form

        contactForm.reset();

        // Remove validation colors

        const fields = [fullName, email, subject, message];

        fields.forEach(field => {

            field.classList.remove("valid", "invalid");

            field.removeAttribute("aria-invalid");

        });

    } else {

        formStatus.textContent =
            "Please correct the highlighted fields.";

        formStatus.classList.add("error");

    }

});


// ==============================
// CLEAR ERRORS WHILE TYPING
// ==============================

const fields = [fullName, email, subject, message];

fields.forEach(field => {

    field.addEventListener("input", function() {

        field.classList.remove("invalid", "valid");

        field.removeAttribute("aria-invalid");

        const error = field.parentElement.querySelector(".form-error");

        error.textContent = "";

        formStatus.textContent = "";

        formStatus.className = "";

    });

});
