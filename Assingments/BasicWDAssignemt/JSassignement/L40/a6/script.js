
let functionOutput = document.getElementById("functionOutput");
let recordOutput = document.getElementById("recordOutput");

function showFunction(title, value) {
    functionOutput.innerHTML += `<p><b>${title}:</b> ${value}</p>`;
}

function showRecord(title, value) {
    recordOutput.innerHTML += `<p><b>${title}:</b> ${value}</p>`;
}


// Assignment 1: Student Subjects and Fee Calculator

function displayStudent(name, ...subjects) {
    showFunction("Student Name", name);
    showFunction("Subjects", subjects.join(", "));
}

displayStudent("Nikhil", "Java", "HTML", "CSS");
displayStudent("Rahul", "Python", "JavaScript");
displayStudent("Aman", "React", "Node.js", "MongoDB", "Express");


// Calculate Total Fees

function calculateTotal(...fees) {
    let total = 0;

    for (let fee of fees) {
        total += fee;
    }

    return total;
}

showFunction("Total of Two Fees", calculateTotal(5000, 3000));
showFunction("Total of Four Fees", calculateTotal(5000, 3000, 2000, 1000));
showFunction("Total with No Fees", calculateTotal());


// Format Student Marks

function formatMarks(name, ...marks) {
    let newMarks = marks.map(mark => mark + 5);

    showFunction("Student Name", name);
    showFunction("Original Marks", marks.join(", "));
    showFunction("Formatted Marks", newMarks.join(", "));
}

formatMarks("Nikhil", 70, 75, 80);
formatMarks("Rahul", 65, 85, 90);


// Assignment 2: Student Record Organizer

let scores = [85, 90, 78, 88, 92];

let [firstScore, ...remainingScores] = scores;

showRecord("First Score", firstScore);
showRecord("Remaining Scores", remainingScores.join(", "));


let studentList = ["Nikhil", "Rahul", "Aman", "Rohit", "Karan"];

let [student1, student2, ...otherStudents] = studentList;

showRecord("First Student", student1);
showRecord("Second Student", student2);
showRecord("Other Students", otherStudents.join(", "));


// Rest with Empty Array

let singleStudent = ["Nikhil"];

let [onlyStudent, ...remainingStudents] = singleStudent;

showRecord("Only Student", onlyStudent);
showRecord("Remaining Students", JSON.stringify(remainingStudents));


// Object Destructuring with Rest Properties

let student = {
    name: "Nikhil",
    email: "nikhil@gmail.com",
    course: "CSE",
    city: "Bhopal",
    age: 23
};

let { name, ...otherDetails } = student;

showRecord("Student Name", name);
showRecord("Other Details", JSON.stringify(otherDetails));
showRecord("Original Student Object", JSON.stringify(student));


// Product Object

let product = {
    name: "Laptop",
    price: 55000,
    brand: "ASUS",
    inStock: true
};

let { name: productName, price, ...otherInfo } = product;

showRecord("Product Name", productName);
showRecord("Product Price", price);
showRecord("Other Product Information", JSON.stringify(otherInfo));
showRecord("Original Product Object", JSON.stringify(product));
