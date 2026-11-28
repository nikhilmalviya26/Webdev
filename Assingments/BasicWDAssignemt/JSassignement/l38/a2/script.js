
function showNotification() {
    document.getElementById("notificationMessage").innerHTML = "RICR Notification displayed successfully!";
}

document.getElementById("showNotification").addEventListener("click", showNotification);

document.getElementById("stopNotification").addEventListener("click", function() {
    document.getElementById("showNotification").removeEventListener("click", showNotification);
});

function showCourseMessage() {
    document.getElementById("courseMessage").innerHTML = "Welcome to the RICR course portal!";
}

document.getElementById("showCourse").addEventListener("click", showCourseMessage);

document.getElementById("disableCourse").addEventListener("click", function() {
    document.getElementById("showCourse").removeEventListener("click", showCourseMessage);
});
