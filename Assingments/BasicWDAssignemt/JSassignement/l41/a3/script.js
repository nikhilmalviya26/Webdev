
let student = {
    name: "Nikhil Malviya",
    age: 23,
    city: "Bhopal",
    course: "B.Tech CSE",
    email: undefined,
    phone: null,

    address: {
        city: "Bhopal",
        state: "Madhya Pradesh"
    }
};

function showProfile() {

    let { name, age, city, course } = student;

    let { name: studentName, course: studentCourse } = student;

    let {
        email = "Not Provided",
        city: studentCity = "Bhopal"
    } = student;

    let { phone = "Not Available" } = student;

    let {
        address: {
            city: addressCity,
            state: addressState
        }
    } = student;

    let result = `
        <h3>Student Profile</h3>
        Name: ${name}<br>
        Age: ${age}<br>
        City: ${city}<br>
        Course: ${course}<br>

        <hr>

        <h3>Selected Properties</h3>
        Student Name: ${studentName}<br>
        Student Course: ${studentCourse}<br>

        <hr>

        <h3>Default Values</h3>
        Email: ${email}<br>
        Default City: ${studentCity}<br>
        Phone Default: ${phone}<br>
        Null Phone Value: ${student.phone}<br>

        <hr>

        <h3>Nested Address</h3>
        Address City: ${addressCity}<br>
        Address State: ${addressState}
    `;

    document.getElementById("studentOutput").innerHTML = result;
}

let course1 = {
    title: "Java Full Stack",
    duration: "6 Months",
    fee: 25000,

    instructor: {
        name: "Amit Sharma",
        experience: "5 Years"
    }
};

let course2 = {
    title: "Web Development",
    fee: 15000,

    instructor: {
        name: "Rahul Verma",
        experience: "3 Years"
    }
};

function displayCourse({
    title = "Untitled Course",
    fee = 0,
    duration = "3 months"
} = {}) {

    return `
        <h3>Course Information</h3>
        Course Name: ${title}<br>
        Duration: ${duration}<br>
        Fee: ₹${fee}<br>
    `;
}

function displayInstructor({
    instructor: {
        name,
        experience
    } = {
        name: "Not Available",
        experience: "Not Available"
    }
} = {}) {

    return `
        <h3>Instructor Information</h3>
        Instructor Name: ${name}<br>
        Experience: ${experience}<br>
    `;
}

function showCourses() {

    let { title: courseName } = course1;

    let result = `
        <h3>Renamed Property</h3>
        Course Name: ${courseName}<br>
        <hr>
    `;

    result += displayCourse(course1);
    result += displayInstructor(course1);

    result += "<hr>";

    result += displayCourse(course2);
    result += displayInstructor(course2);

    result += "<hr>";

    result += `
        <h3>Default Course</h3>
        ${displayCourse()}
    `;

    document.getElementById("courseOutput").innerHTML = result;
}
