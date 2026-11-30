
let output = document.getElementById("output");

function show(title, value) {
    output.innerHTML += `<p><b>${title}:</b> ${value}</p>`;
}

output.innerHTML += "<h2>Assignment 1</h2>";

let courses = ["Java", "Python", "JavaScript", "React"];
let [course1, course2, course3] = courses;

show("First Course", course1);
show("Second Course", course2);
show("Third Course", course3);

let marks = [85, 90, 78, 88];
let [mark1, mark2, mark3, mark4] = marks;

show("Student Marks", [mark1, mark2, mark3, mark4].join(", "));

let studentDetails = ["Nikhil", 23, "Bhopal", "CSE"];
let [name, age] = studentDetails;

show("Student Name", name);
show("Student Age", age);

let colors = ["Red", "Green", "Blue"];
let [firstColor, , thirdColor] = colors;

show("First Color", firstColor);
show("Third Color", thirdColor);

let student = ["Rahul", 21];
let [studentName, studentAge, city = "Bhopal"] = student;

show("Default City", city);

let studentMarks = [75, 80];
let [firstMark, secondMark, thirdMark = 0] = studentMarks;

show("Default Third Mark", thirdMark);

let [value1 = "Default Value"] = [undefined];
let [value2 = "Default Value"] = [null];

show("Undefined Default", value1);
show("Null Value", value2);


output.innerHTML += "<h2>Assignment 2</h2>";

let students = ["Nikhil", "Rahul", "Aman", "Rohit", "Karan"];
let [classRepresentative, ...otherStudents] = students;

show("Class Representative", classRepresentative);
show("Other Students", otherStudents.join(", "));

let scores = [90, 85, 78, 92, 88];
let [score1, score2, ...remainingScores] = scores;

show("First Two Scores", `${score1}, ${score2}`);
show("Remaining Scores", remainingScores.join(", "));

let student1Score = 75;
let student2Score = 95;

show("Before Swapping", `${student1Score}, ${student2Score}`);

[student1Score, student2Score] = [student2Score, student1Score];

show("After Swapping", `${student1Score}, ${student2Score}`);

let extraScores = [65, 70];
let [firstScore, secondScore, thirdScore = 50] = extraScores;

show("Default Third Score", thirdScore);
