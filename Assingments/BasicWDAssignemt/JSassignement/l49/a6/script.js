
async function getStudents() {
    let response = await fetch("https://jsonplaceholder.typicode.com/users");

    console.log("Response Object:", response);
    console.log("Status:", response.status);
    console.log("OK:", response.ok);
    console.log("Status Text:", response.statusText);

    let students = await response.json();

    console.log("Student Data:", students);
}

getStudents();


async function displayStudentRecords() {
    let response = await fetch("https://jsonplaceholder.typicode.com/users");

    let students = await response.json();

    console.log("First Student Name:", students[0].name);
    console.log("First Student Email:", students[0].email);
    console.log("First Student City:", students[0].address.city);

    console.log("Second Student Name:", students[1].name);
    console.log("Second Student Email:", students[1].email);

    console.log("All Student Records:", students);
}

displayStudentRecords();


let student = {
    name: "Nikhil",
    age: 23,
    course: "B.Tech CSE"
};

let jsonData = JSON.stringify(student);

console.log("Student Object:", student);
console.log("JSON String:", jsonData);
