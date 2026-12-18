
function calculateTotal(marks, callback) {
    let total = marks[0] + marks[1] + marks[2];
    callback(total);
}

function displayTotal(total) {
    console.log("Total Marks: " + total);
}

calculateTotal([80, 75, 90], displayTotal);

calculateTotal([85, 70, 95], function(total) {
    console.log("Total Marks using Anonymous Callback: " + total);
});

function getStudentName(callback) {
    let name = "Nikhil";
    callback(name);
}

getStudentName(function(studentName) {
    console.log("Student Name: " + studentName);
});
