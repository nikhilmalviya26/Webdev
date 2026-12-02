
let formatterOutput = document.getElementById("formatterOutput");
let validationOutput = document.getElementById("validationOutput");

function showFormatter(title, value) {
    formatterOutput.innerHTML += `<p><b>${title}:</b> ${value}</p>`;
}

function showValidation(title, value) {
    validationOutput.innerHTML += `<p><b>${title}:</b> ${value}</p>`;
}


// Assignment 1: Student Score & Fee Formatter

let studentScore = 85;
let courseFee = 125000;
let attendance = 92.5678;
let studentPercentage = 87.456;
let largeNumber = 123456789;


// toString() converts a number into a string.
let scoreString = studentScore.toString();

showFormatter("Original Score", studentScore);
showFormatter("Score as String", scoreString);
showFormatter("Score Data Type", typeof scoreString);


// toLocaleString() formats numbers according to Indian style.
showFormatter("Course Fee in Indian Format",
    courseFee.toLocaleString("en-IN"));


// toLocaleString() with currency option displays INR.
showFormatter("Course Fee in INR",
    courseFee.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR"
    }));


// toFixed() displays a fixed number of decimal places.
showFormatter("Attendance Percentage",
    attendance.toFixed(2));


// toPrecision() formats a number using significant digits.
showFormatter("Student Percentage",
    studentPercentage.toPrecision(4));


// toExponential() converts a number into exponential notation.
showFormatter("Large Number in Exponential Form",
    largeNumber.toExponential(3));


// Assignment 2: Student Data Validation & Numeric Text Processing

let integerScore = 85;
let decimalScore = 85.75;
let numericString = "85";
let invalidNumber = NaN;
let infiniteNumber = Infinity;


// Number.isInteger() checks whether a value is an integer.
showValidation("Integer Score",
    Number.isInteger(integerScore));

showValidation("Decimal Score",
    Number.isInteger(decimalScore));


// A numeric string is not a number type.
showValidation("Numeric String as Integer",
    Number.isInteger(numericString));


// Number.isNaN() checks whether a value is NaN.
showValidation("Is NaN",
    Number.isNaN(invalidNumber));

showValidation("Is Normal Number NaN",
    Number.isNaN(integerScore));


// Number.isFinite() checks finite numeric values.
showValidation("Is Integer Score Finite",
    Number.isFinite(integerScore));

showValidation("Is Infinity Finite",
    Number.isFinite(infiniteNumber));


// Number.isSafeInteger() checks safe integer values.
showValidation("Is 85 a Safe Integer",
    Number.isSafeInteger(integerScore));

showValidation("Is MAX_SAFE_INTEGER Safe",
    Number.isSafeInteger(Number.MAX_SAFE_INTEGER));


// Number.parseInt() converts text into an integer.
let text1 = "85";
let text2 = "120px";
let text3 = "hello";

showValidation("Parse Integer 85",
    Number.parseInt(text1));

showValidation("Parse Integer 120px",
    Number.parseInt(text2));

showValidation("Parse Integer hello",
    Number.parseInt(text3));


// Number.parseFloat() converts text into a decimal number.
let decimalText = "85.75";

showValidation("Parse Float 85.75",
    Number.parseFloat(decimalText));

showValidation("Parse Float 120px",
    Number.parseFloat(text2));

showValidation("Parse Float hello",
    Number.parseFloat(text3));


// Parsing only reads the valid numeric prefix.
// It does not guarantee that the complete input is valid.

showValidation("Original Numeric String",
    numericString);

showValidation("Original Decimal Text",
    decimalText);
