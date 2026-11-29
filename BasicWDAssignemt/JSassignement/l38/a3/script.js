
document.getElementById("child").addEventListener("click", function() {
    console.log("Child button clicked");
});

document.getElementById("parent").addEventListener("click", function() {
    console.log("Parent div clicked");
});

document.getElementById("grandparent").addEventListener("click", function() {
    console.log("Grandparent div clicked");
});

document.getElementById("courseButton").addEventListener("click", function(event) {
    console.log("Course button clicked");
    event.stopPropagation();
});

document.getElementById("courseSection").addEventListener("click", function() {
    console.log("Course section clicked");
});

document.getElementById("dashboard").addEventListener("click", function() {
    console.log("Student dashboard clicked");
});
