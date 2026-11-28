
let link = document.querySelector("a");

link.addEventListener("click", function(event) {
    event.preventDefault();
    console.log("Link navigation prevented.");
});

let form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let nameInput = document.getElementById("nameInput");
    let name = nameInput.value.trim();

    if (name === "") {
        document.getElementById("message").innerHTML = "Please enter your name.";
    } else {
        document.getElementById("message").innerHTML = "Welcome to RICR, " + name + "!";
    }
});
