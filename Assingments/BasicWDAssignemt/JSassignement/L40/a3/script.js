
let marksOutput = document.getElementById("marksOutput");
let geometryOutput = document.getElementById("geometryOutput");

function showMarks(title, value) {
    marksOutput.innerHTML += `<p><b>${title}:</b> ${value}</p>`;
}

function showGeometry(title, value) {
    geometryOutput.innerHTML += `<p><b>${title}:</b> ${value}</p>`;
}

let marks = [85.6, 72.4, 90.8, 65.5, 88.9];

showMarks("Student Marks", marks.join(", "));
showMarks("Round Mark", Math.round(85.6));
showMarks("Floor Mark", Math.floor(85.6));
showMarks("Ceil Mark", Math.ceil(85.6));
showMarks("Truncated Mark", Math.trunc(85.6));
showMarks("Lowest Mark", Math.min(...marks));
showMarks("Highest Mark", Math.max(...marks));

let difference = 75 - 90;
showMarks("Absolute Difference", Math.abs(difference));

showMarks("Addition", 80 + 90);
showMarks("Subtraction", 90 - 75);
showMarks("Multiplication", 80 * 2);
showMarks("Division", 90 / 2);
showMarks("Remainder", 85 % 2);

showMarks("Sign of Positive Number", Math.sign(10));
showMarks("Sign of Negative Number", Math.sign(-10));
showMarks("Sign of Zero", Math.sign(0));

let radius = 7;
let sideA = 3;
let sideB = 4;

showGeometry("Value of PI", Math.PI);

let circumference = 2 * Math.PI * radius;
showGeometry("Circle Circumference", circumference);

showGeometry("Square of Radius", Math.pow(radius, 2));
showGeometry("Square Root of 64", Math.sqrt(64));
showGeometry("Square Root of -25", Math.sqrt(-25));
showGeometry("Cube Root of 27", Math.cbrt(27));

let hypotenuse = Math.hypot(sideA, sideB);
showGeometry("Triangle Hypotenuse", hypotenuse);

showGeometry("2 Raised to Power 3", 2 ** 3);

showGeometry("Sign of 25", Math.sign(25));
showGeometry("Sign of -15", Math.sign(-15));
showGeometry("Sign of 0", Math.sign(0));
