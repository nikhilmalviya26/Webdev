
function calculateTotal(html, css, javascript) {
    return html + css + javascript;
}

let htmlMarks = 85;
let cssMarks = 80;
let javascriptMarks = 90;

console.log("Starting marks calculation");
document.getElementById("marksOutput").innerHTML += "Starting marks calculation<br>";

let total = calculateTotal(htmlMarks, cssMarks, javascriptMarks);

console.log("Total Marks:", total);
document.getElementById("marksOutput").innerHTML += "HTML Marks: " + htmlMarks + "<br>";
document.getElementById("marksOutput").innerHTML += "CSS Marks: " + cssMarks + "<br>";
document.getElementById("marksOutput").innerHTML += "JavaScript Marks: " + javascriptMarks + "<br>";
document.getElementById("marksOutput").innerHTML += "Total Marks: " + total + "<br>";

console.log("Calculation completed");
document.getElementById("marksOutput").innerHTML += "Calculation completed<br>";


console.log("Course activity started");
document.getElementById("asyncOutput").innerHTML += "Course activity started<br>";

setTimeout(function() {
    console.log("Loading course information");
    document.getElementById("asyncOutput").innerHTML += "Loading course information<br>";
}, 2000);

console.log("Student can continue browsing");
document.getElementById("asyncOutput").innerHTML += "Student can continue browsing<br>";

setTimeout(function() {
    console.log("Course information ready");
    document.getElementById("asyncOutput").innerHTML += "Course information ready<br>";
}, 4000);


console.log("Synchronous message 1");
console.log("Synchronous message 2");
console.log("Synchronous message 3");

document.getElementById("syncOutput").innerHTML =
    "Synchronous message 1<br>" +
    "Synchronous message 2<br>" +
    "Synchronous message 3";
