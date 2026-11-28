
let studentName = document.getElementById("studentName");
let courseName = document.getElementById("courseName");

studentName.addEventListener("input", function() {
    document.getElementById("namePreview").innerHTML = studentName.value;
});

courseName.addEventListener("input", function() {
    document.getElementById("coursePreview").innerHTML = courseName.value;
});

let form = document.getElementById("enrollmentForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("message").innerHTML = "Enrollment form submitted!";
});
