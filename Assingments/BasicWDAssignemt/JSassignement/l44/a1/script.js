
const usernamePattern = /^[a-zA-Z0-9]{4,10}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[0-9]{10}$/;

const username1 = "Nikhil123";
const username2 = "Nik@123";

const email1 = "nikhil@gmail.com";
const email2 = "nikhil gmail.com";

const phone1 = "9876543210";
const phone2 = "987654321";

let studentOutput = "";

if (usernamePattern.test(username1)) {
    studentOutput += `<p>${username1}: Valid Username</p>`;
    console.log(username1 + ": Valid Username");
} else {
    studentOutput += `<p>${username1}: Invalid Username</p>`;
    console.log(username1 + ": Invalid Username");
}

if (usernamePattern.test(username2)) {
    studentOutput += `<p>${username2}: Valid Username</p>`;
    console.log(username2 + ": Valid Username");
} else {
    studentOutput += `<p>${username2}: Invalid Username</p>`;
    console.log(username2 + ": Invalid Username");
}

if (emailPattern.test(email1)) {
    studentOutput += `<p>${email1}: Valid Email</p>`;
    console.log(email1 + ": Valid Email");
} else {
    studentOutput += `<p>${email1}: Invalid Email</p>`;
    console.log(email1 + ": Invalid Email");
}

if (emailPattern.test(email2)) {
    studentOutput += `<p>${email2}: Valid Email</p>`;
    console.log(email2 + ": Valid Email");
} else {
    studentOutput += `<p>${email2}: Invalid Email</p>`;
    console.log(email2 + ": Invalid Email");
}

if (phonePattern.test(phone1)) {
    studentOutput += `<p>${phone1}: Valid Phone Number</p>`;
    console.log(phone1 + ": Valid Phone Number");
} else {
    studentOutput += `<p>${phone1}: Invalid Phone Number</p>`;
    console.log(phone1 + ": Invalid Phone Number");
}

if (phonePattern.test(phone2)) {
    studentOutput += `<p>${phone2}: Valid Phone Number</p>`;
    console.log(phone2 + ": Valid Phone Number");
} else {
    studentOutput += `<p>${phone2}: Invalid Phone Number</p>`;
    console.log(phone2 + ": Invalid Phone Number");
}

document.getElementById("studentOutput").innerHTML = studentOutput;


const accessCodePattern = /^[A-Z]{3}$/;
const digitPattern = /^[0-9]+$/;
const messagePattern = /course/i;

const accessCodes = ["ABC", "XYZ", "AbC", "ABCD"];
const numberCodes = ["123456", "98765", "12A45", "123 456"];
const messages = [
    "I am learning course topics",
    "This is a COURSE",
    "I like JavaScript",
    "Course registration is open"
];

let courseOutput = "<h3>Three Letter Access Codes</h3>";

accessCodes.forEach(code => {
    if (accessCodePattern.test(code)) {
        courseOutput += `<p>${code}: Valid Access Code</p>`;
        console.log(code + ": Valid Access Code");
    } else {
        courseOutput += `<p>${code}: Invalid Access Code</p>`;
        console.log(code + ": Invalid Access Code");
    }
});

courseOutput += "<h3>Numeric Access Codes</h3>";

numberCodes.forEach(code => {
    if (digitPattern.test(code)) {
        courseOutput += `<p>${code}: Valid Numeric Code</p>`;
        console.log(code + ": Valid Numeric Code");
    } else {
        courseOutput += `<p>${code}: Invalid Numeric Code</p>`;
        console.log(code + ": Invalid Numeric Code");
    }
});

courseOutput += "<h3>Course Message Checker</h3>";

messages.forEach(message => {
    if (messagePattern.test(message)) {
        courseOutput += `<p>${message}: Course word found</p>`;
        console.log(message + ": Course word found");
    } else {
        courseOutput += `<p>${message}: Course word not found</p>`;
        console.log(message + ": Course word not found");
    }
});

document.getElementById("courseOutput").innerHTML = courseOutput;
