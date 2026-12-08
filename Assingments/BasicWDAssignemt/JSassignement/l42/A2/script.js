
const studentJSON = '{"name":"Nikhil","age":23,"course":"B.Tech CSE","marks":85}';

const student = JSON.parse(studentJSON);

let studentOutput = `
    <h3>Parsed Student Object</h3>
    <p>${JSON.stringify(student)}</p>
    <p>Name: ${student.name}</p>
    <p>Course: ${student.course}</p>
    <p>Marks: ${student.marks}</p>
`;

const coursesJSON = '["Java","Python","JavaScript","React"]';

const courses = JSON.parse(coursesJSON);

studentOutput += `
    <h3>Course Array</h3>
    <p>First Course: ${courses[0]}</p>
    <p>Last Course: ${courses[courses.length - 1]}</p>
`;

const numberJSON = "100";

const number = JSON.parse(numberJSON);

studentOutput += `
    <h3>Parsed Number</h3>
    <p>Value: ${number}</p>
    <p>Type: ${typeof number}</p>
`;

student.marks = 95;

const updatedStudentJSON = JSON.stringify(student);

studentOutput += `
    <h3>Updated Student Data</h3>
    <p>${updatedStudentJSON}</p>
    <p>Type: ${typeof updatedStudentJSON}</p>
    <h3>Formatted Student JSON</h3>
    <pre>${JSON.stringify(student, null, 2)}</pre>
`;

document.getElementById("studentOutput").innerHTML = studentOutput;


const courseJSON = '{"title":"Full Stack Development","duration":"6 Months","fee":15000,"topics":["HTML","CSS","JavaScript"]}';

const originalCourseJSON = courseJSON;

const course = JSON.parse(courseJSON);

let courseOutput = `
    <h3>Parsed Course Object</h3>
    <p>Title: ${course.title}</p>
    <p>Fee: ${course.fee}</p>
    <h4>Topics</h4>
    <ul>
        ${course.topics.map(topic => `<li>${topic}</li>`).join("")}
    </ul>
`;

course.fee = 18000;
course.topics.push("React");

const updatedCourseJSON = JSON.stringify(course);

courseOutput += `
    <h3>Updated Course Data</h3>
    <p>Compact JSON:</p>
    <pre>${updatedCourseJSON}</pre>

    <p>Formatted JSON:</p>
    <pre>${JSON.stringify(course, null, 2)}</pre>

    <h3>Original JSON Text</h3>
    <pre>${originalCourseJSON}</pre>

    <p>Original JSON remains unchanged: ${originalCourseJSON === courseJSON}</p>
`;

const invalidJSON = '{"title":"JavaScript","fee":10000,}';

try {
    const invalidData = JSON.parse(invalidJSON);
    courseOutput += `<p>${JSON.stringify(invalidData)}</p>`;
} catch (error) {
    courseOutput += `
        <h3>JSON Error Checker</h3>
        <p>Invalid JSON detected!</p>
        <p>${error.message}</p>
    `;
}

document.getElementById("courseOutput").innerHTML = courseOutput;
