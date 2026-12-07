
let admissionOutput = document.getElementById("admissionOutput");
let deadlineOutput = document.getElementById("deadlineOutput");

function showAdmission(title, value) {
    admissionOutput.innerHTML += `<p><b>${title}:</b> ${value}</p>`;
}

function showDeadline(title, value) {
    deadlineOutput.innerHTML += `<p><b>${title}:</b> ${value}</p>`;
}


// Assignment 1: Student Admission Date Manager

let currentDate = new Date();

showAdmission("Current Date and Time", currentDate.toString());

let admissionDate = new Date(2026, 7, 15);

showAdmission("Admission Date", admissionDate.toDateString());

let examDate = new Date("2026-12-20T10:30:00");

showAdmission("Exam Date", examDate.toDateString());

showAdmission("Exam Hour", examDate.getHours());

let timestampDate = new Date(0);

showAdmission("Timestamp Zero", timestampDate.toISOString());

showAdmission("Current Timestamp", Date.now());


// Copying Admission Date

let copiedDate = new Date(admissionDate);

copiedDate.setDate(copiedDate.getDate() + 10);

showAdmission("Original Admission Date", admissionDate.toDateString());

showAdmission("Modified Copied Date", copiedDate.toDateString());


// Getter Methods

showAdmission("Full Year", admissionDate.getFullYear());

showAdmission("Month", admissionDate.getMonth() + 1);

showAdmission("Date of Month", admissionDate.getDate());

showAdmission("Day of Week", admissionDate.getDay());

showAdmission("Hours", admissionDate.getHours());

showAdmission("Timestamp", admissionDate.getTime());


// UTC Getter Methods

showAdmission("UTC Full Year", admissionDate.getUTCFullYear());

showAdmission("UTC Hours", admissionDate.getUTCHours());


// Assignment 2: Assignment Deadline Manager

let dueDate = new Date(2026, 10, 25, 10, 30, 0);

showDeadline("Original Due Date", dueDate.toString());


// Move deadline forward by seven days

dueDate.setDate(dueDate.getDate() + 7);

showDeadline("After Adding 7 Days", dueDate.toDateString());


// Change Month and Year

dueDate.setMonth(11);

dueDate.setFullYear(2027);

showDeadline("After Changing Month and Year", dueDate.toDateString());


// Update Deadline Time

dueDate.setHours(14);

dueDate.setMinutes(45);

dueDate.setSeconds(30);

showDeadline("Updated Deadline", dueDate.toDateString());

showDeadline("Updated Time", dueDate.toLocaleTimeString("en-IN"));

showDeadline("Indian Date Format", dueDate.toLocaleDateString("en-IN"));

showDeadline("ISO Date Format", dueDate.toISOString());


// Move Another Date Backward by Seven Days

let previousDate = new Date(2026, 11, 15);

previousDate.setDate(previousDate.getDate() - 7);

showDeadline("Date After Moving Back 7 Days",
    previousDate.toDateString());


// Date.parse() Method

let dateString = "2026-12-25";

let parsedDate = Date.parse(dateString);

showDeadline("Date.parse() Timestamp", parsedDate);


// Valid and Invalid Dates

let validDate = new Date("2026-12-25");

let invalidDate = new Date("invalid-date");

showDeadline("Valid Date", validDate.toDateString());

showDeadline("Invalid Date", invalidDate.toString());

showDeadline("Is Valid Date",
    !Number.isNaN(validDate.getTime()));

showDeadline("Is Invalid Date",
    Number.isNaN(invalidDate.getTime()));


// isValidDate() Function

function isValidDate(value) {
    return value instanceof Date &&
        !Number.isNaN(value.getTime());
}

showDeadline("Check Valid Date Function", isValidDate(validDate));

showDeadline("Check Invalid Date Function", isValidDate(invalidDate));
