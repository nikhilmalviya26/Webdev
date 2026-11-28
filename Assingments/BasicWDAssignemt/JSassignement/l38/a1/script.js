
function viewProfile() {
    document.getElementById("dashboardMessage").innerHTML = "Viewing student profile.";
}

document.getElementById("profile").addEventListener("click", viewProfile);

document.getElementById("course").addEventListener("click", () => {
    document.getElementById("dashboardMessage").innerHTML = "Viewing course details.";
});

document.getElementById("attendance").addEventListener("click", function() {
    document.getElementById("dashboardMessage").innerHTML = "Checking attendance.";
});

document.getElementById("offer").addEventListener("click", function() {
    document.getElementById("offerMessage").innerHTML = "Offer claimed successfully!";
}, { once: true });

document.getElementById("tasks").addEventListener("click", function() {
    document.getElementById("taskMessage1").innerHTML = "Course task completed.";
});

document.getElementById("tasks").addEventListener("click", function() {
    document.getElementById("taskMessage2").innerHTML = "Progress updated successfully.";
});
