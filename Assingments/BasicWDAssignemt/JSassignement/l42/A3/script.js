
const student = {
    name: "Nikhil",
    age: 23,
    course: "B.Tech CSE",
    subjects: ["Java", "Python", "DBMS", "Operating System"]
};

let studentOutput = `
    <h3>Student Information</h3>
    <p>Name using dot notation: ${student.name}</p>
    <p>Age using bracket notation: ${student["age"]}</p>
    <p>Course: ${student.course}</p>

    <h3>Student Subjects</h3>
    <p>First Subject: ${student.subjects[0]}</p>
    <p>Second Subject: ${student.subjects[1]}</p>
    <p>Last Subject: ${student.subjects[student.subjects.length - 1]}</p>
    <p>Total Subjects: ${student.subjects.length}</p>
`;

const students = [
    { name: "Rahul", age: 21, course: "B.Tech CSE" },
    { name: "Aman", age: 22, course: "B.Tech IT" },
    { name: "Priya", age: 20, course: "B.Tech CSE" }
];

studentOutput += `
    <h3>Students Records</h3>
    <p>First Student: ${students[0].name}</p>
    <p>Second Student Course: ${students[1].course}</p>
    <p>Third Student Age: ${students[2].age}</p>
`;

const employee = {
    name: "Amit",
    department: {
        name: "Development",
        floor: 3
    },
    skills: ["JavaScript", "React", "Node.js"]
};

studentOutput += `
    <h3>Employee Information</h3>
    <p>Employee Name: ${employee.name}</p>
    <p>Department: ${employee.department.name}</p>
    <p>Floor: ${employee.department.floor}</p>
    <p>First Skill: ${employee.skills[0]}</p>
`;

document.getElementById("studentOutput").innerHTML = studentOutput;


const courses = [
    {
        title: "Java Programming",
        duration: "4 Months",
        fee: 8000,
        students: ["Nikhil", "Rahul"],
        instructor: {
            name: "Raj Sharma",
            department: "Programming"
        }
    },
    {
        title: "Web Development",
        duration: "6 Months",
        fee: 12000,
        students: ["Aman", "Priya"],
        instructor: {
            name: "Amit Verma",
            department: "Web Development"
        }
    },
    {
        title: "Python Programming",
        duration: "3 Months",
        fee: 6000,
        students: ["Rohit", "Neha"],
        instructor: {
            name: "Ravi Kumar",
            department: "Python Development"
        }
    }
];

// JavaScript objects can contain values directly, while JSON is a text format with stricter syntax rules.

const selectedCourse = courses[0];

let courseOutput = `
    <h3>Course Information</h3>
    <p>Selected Course: ${selectedCourse.title}</p>
    <p>Duration: ${selectedCourse.duration}</p>
    <p>Fee: ${selectedCourse.fee}</p>
    <p>Instructor: ${selectedCourse.instructor.name}</p>
    <p>Department: ${selectedCourse.instructor.department}</p>
    <p>Enrolled Student: ${selectedCourse.students[0]}</p>

    <h3>All Course Records</h3>
`;

courses.forEach((course, index) => {
    courseOutput += `
        <h4>Course ${index + 1}: ${course.title}</h4>
        <p>Duration: ${course.duration}</p>
        <p>Fee: ${course.fee}</p>
        <p>Instructor: ${course.instructor.name}</p>
        <p>Students: ${course.students.join(", ")}</p>
    `;
});

fetch("courses.json")
    .then(response => response.json())
    .then(jsonCourses => {
        courseOutput += `
            <h3>JSON Course Records</h3>
            <pre>${JSON.stringify(jsonCourses, null, 2)}</pre>
        `;

        document.getElementById("courseOutput").innerHTML = courseOutput;
    })
    .catch(error => {
        courseOutput += `<p>Unable to load JSON file: ${error.message}</p>`;
        document.getElementById("courseOutput").innerHTML = courseOutput;
    });

