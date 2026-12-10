
const emailInput = document.getElementById("studentEmail");
const passwordInput = document.getElementById("studentPassword");

document.getElementById("checkEmail").addEventListener("click", function() {
    const email = emailInput.value;

    if (emailInput.checkValidity()) {
        console.log("Valid Email:", email);
        document.getElementById("studentOutput").innerHTML =
            "<p>Email is valid: " + email + "</p>";
    } else {
        console.log("Invalid Email Format");
        document.getElementById("studentOutput").innerHTML =
            "<p>Invalid Email Format</p>";
    }
});


document.getElementById("checkPassword").addEventListener("click", function() {
    const password = passwordInput.value;

    if (password.length >= 8 && password.length <= 20 && passwordInput.checkValidity()) {
        console.log("Valid Password Length");
        document.getElementById("studentOutput").innerHTML +=
            "<p>Password length is valid.</p>";
    } else {
        console.log("Invalid Password Length");
        document.getElementById("studentOutput").innerHTML +=
            "<p>Password length is invalid.</p>";
    }
});


const registrationForm = document.getElementById("registrationForm");

registrationForm.addEventListener("submit", function(event) {
    const isValid = registrationForm.checkValidity();

    if (!isValid) {
        event.preventDefault();

        console.log("Registration Failed: Please enter valid email and password.");
        document.getElementById("registrationOutput").innerHTML =
            "<p>Registration Failed: Invalid form details.</p>";
    } else {
        event.preventDefault();

        console.log("Registration Successful!");
        document.getElementById("registrationOutput").innerHTML =
            "<p>Registration Successful!</p>";
    }
});

// Server-side validation is necessary because client-side validation can be bypassed.
