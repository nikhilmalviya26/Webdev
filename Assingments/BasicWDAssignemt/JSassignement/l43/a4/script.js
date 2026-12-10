
function validateName() {
    const name = document.getElementById("name");
    const error = document.getElementById("nameError");

    if (name.value.trim() === "") {
        error.textContent = "Please enter your name.";
    } else {
        error.textContent = "";
    }
}

const username = document.getElementById("username");
const usernameError = document.getElementById("usernameError");

username.addEventListener("input", function() {
    if (username.value.trim() === "") {
        usernameError.textContent = "Username cannot be empty.";
    } else {
        usernameError.textContent = "";
    }
});

const studentEmail = document.getElementById("studentEmail");
const emailError = document.getElementById("emailError");

studentEmail.addEventListener("input", function() {
    if (studentEmail.value !== "" && studentEmail.validity.typeMismatch) {
        emailError.textContent = "Please enter a valid email address.";
    } else {
        emailError.textContent = "";
    }
});

const courseEmail = document.getElementById("courseEmail");

document.getElementById("checkEmail").addEventListener("click", function() {
    if (courseEmail.validity.typeMismatch) {
        courseEmail.setCustomValidity("Please enter an email in the correct format.");
    } else {
        courseEmail.setCustomValidity("");
    }

    const isValid = courseEmail.checkValidity();

    console.log("Email Validity:", isValid);

    if (!isValid) {
        courseEmail.reportValidity();
        console.log("Validation Message:", courseEmail.validationMessage);
    } else {
        courseEmail.reportValidity();
        console.log("Email is valid:", courseEmail.value);
    }
});

