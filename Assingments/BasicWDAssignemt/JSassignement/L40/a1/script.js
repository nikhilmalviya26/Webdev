
let studentOutput = document.getElementById("studentOutput");
let courseOutput = document.getElementById("courseOutput");

function showStudent(title, value) {
    studentOutput.innerHTML += `<p><b>${title}:</b> ${value}</p>`;
}

function showCourse(title, value) {
    courseOutput.innerHTML += `<p><b>${title}:</b> ${value}</p>`;
}


// Assignment 1: Student Text Formatter

// trim() removes extra spaces from both ends.
let studentName = " rAHUL shARma ";

showStudent("Original Name", JSON.stringify(studentName));

let formattedName = studentName.trim().toUpperCase();

showStudent("Trimmed and Uppercase Name", formattedName);


// String containing JavaScript course information
let courseDescription = "JavaScript is a popular programming language for web development";

showStudent("Course Description", courseDescription);

// charAt() returns the character at a specified position.
showStudent("Character at Index 0", courseDescription.charAt(0));

// at() returns a character using positive or negative index.
showStudent("Character at Index 5", courseDescription.at(5));
showStudent("Last Character", courseDescription.at(-1));

// slice() extracts a portion of a string.
showStudent("Slice (0, 10)", courseDescription.slice(0, 10));

// substring() extracts characters between two positions.
showStudent("Substring (11, 20)", courseDescription.substring(11, 20));

// indexOf() returns the first position of a word.
showStudent("Index of Programming", courseDescription.indexOf("programming"));

// lastIndexOf() returns the last occurrence of a character.
showStudent("Last Index of a", courseDescription.lastIndexOf("a"));

// includes() checks whether a string contains given text.
showStudent("Contains JavaScript", courseDescription.includes("JavaScript"));

// startsWith() checks the beginning of a string.
let fileName = "javascript_notes.pdf";

showStudent("Starts With javascript", fileName.startsWith("javascript"));

// endsWith() checks the ending of a string.
showStudent("Ends With pdf", fileName.endsWith(".pdf"));


// Assignment 2: Course Description Processor

// Original string containing HTML twice.
let courseMessage = "HTML is used to create webpages and HTML is easy to learn";

showCourse("Original Message", courseMessage);

// replace() replaces only the first matching occurrence.
let replacedMessage = courseMessage.replace("HTML", "JavaScript");

showCourse("After replace()", replacedMessage);

// replaceAll() replaces every matching occurrence.
let replacedAllMessage = courseMessage.replaceAll("HTML", "JavaScript");

showCourse("After replaceAll()", replacedAllMessage);

// toUpperCase() converts all letters to uppercase.
showCourse("Uppercase Message", courseMessage.toUpperCase());

// toLowerCase() converts all letters to lowercase.
showCourse("Lowercase Message", courseMessage.toLowerCase());


// concat() combines two or more strings.
let greeting = "Hello";
let studentGroup = "RICR Students";

let combinedMessage = greeting.concat(" ", studentGroup);

showCourse("Combined Message", combinedMessage);


// repeat() repeats a string multiple times.
let separator = "*".repeat(10);

showCourse("Separator", separator);


// split(",") converts comma-separated text into an array.
let courseList = "HTML,CSS,JavaScript,React";

let courses = courseList.split(",");

showCourse("Course Array", JSON.stringify(courses));


// split(" ") separates a sentence into words.
let sentence = "Learning JavaScript is very interesting";

let words = sentence.split(" ");

showCourse("Words Array", JSON.stringify(words));


// trimStart() removes spaces from the beginning.
let startText = "   Welcome to RICR";

showCourse("Original Start Text", JSON.stringify(startText));
showCourse("After trimStart()", JSON.stringify(startText.trimStart()));


// trimEnd() removes spaces from the ending.
let endText = "Welcome to RICR   ";

showCourse("Original End Text", JSON.stringify(endText));
showCourse("After trimEnd()", JSON.stringify(endText.trimEnd()));


// String methods return new strings.
// They do not directly change the original string.

showCourse("Original Course Message", courseMessage);
showCourse("Original Student Name", JSON.stringify(studentName));
