
let registrationOutput = document.getElementById("registrationOutput");
let deadlineOutput = document.getElementById("deadlineOutput");

function showRegistration(title, value) {
    registrationOutput.innerHTML += `<p><b>${title}:</b> ${value}</p>`;
}

function showDeadline(title, value) {
    deadlineOutput.innerHTML += `<p><b>${title}:</b> ${value}</p>`;
}


// Assignment 1: Student Registration Date Viewer

let currentDate = new Date();

showRegistration("Current Date and Time", currentDate);

let birthday = new Date("2005-08-15");

showRegistration("Student Birthday", birthday.toDateString());

let eventDate = new Date(2026, 10, 15);

showRegistration("Institute Event Date", eventDate.toDateString());

let timestampDate = new Date(0);

showRegistration("Timestamp Zero", timestampDate.toISOString());

showRegistration("Birthday Year", birthday.getFullYear());

showRegistration("Birthday Month", birthday.getMonth() + 1);

showRegistration("Birthday Day", birthday.getDate());

showRegistration("Birthday Weekday Index", birthday.getDay());

showRegistration("Readable Birthday", birthday.toDateString());

showRegistration("Birthday Indian Format",
    birthday.toLocaleDateString("en-IN"));

showRegistration("Date() Output", Date());

showRegistration("new Date() Output", new Date());


// Assignment 2: RICR Assignment Deadline Manager

let deadline = new Date(2026, 10, 30, 10, 30, 0);

showDeadline("Original Deadline", deadline.toString());

showDeadline("Deadline Year", deadline.getFullYear());

showDeadline("Deadline Month", deadline.getMonth() + 1);

showDeadline("Deadline Date", deadline.getDate());

showDeadline("Deadline Weekday Index", deadline.getDay());

showDeadline("Deadline Hours", deadline.getHours());

showDeadline("Deadline Minutes", deadline.getMinutes());

showDeadline("Deadline Seconds", deadline.getSeconds());


// Moving deadline forward by seven days

deadline.setDate(deadline.getDate() + 7);

showDeadline("After Adding 7 Days", deadline.toDateString());


// Changing year and month

deadline.setFullYear(2027);

deadline.setMonth(0);

showDeadline("After Changing Year and Month", deadline.toDateString());


// Changing hours and minutes

deadline.setHours(14);

deadline.setMinutes(45);

showDeadline("Updated Deadline", deadline.toDateString());

showDeadline("Updated Deadline Time", deadline.toLocaleTimeString("en-IN"));

showDeadline("Updated Indian Date",
    deadline.toLocaleDateString("en-IN"));


// Moving date backward by one day

let previousDate = new Date(2026, 11, 1);

showDeadline("Original Date", previousDate.toDateString());

previousDate.setDate(previousDate.getDate() - 1);

showDeadline("Date After Moving Back One Day",
    previousDate.toDateString());


// Displaying UTC formatted date

showDeadline("UTC Formatted Date", deadline.toISOString());
