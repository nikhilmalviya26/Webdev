
let studentOutput = document.getElementById("studentOutput");
let courseOutput = document.getElementById("courseOutput");


// Assignment 1: Student Profile JSON Designer

let student = {
    name: "Nikhil Malviya",
    middleName: null,
    age: 23,
    course: "Computer Science Engineering",
    city: "Bhopal",
    hasPaidFees: true,

    address: {
        city: "Bhopal",
        state: "Madhya Pradesh",
        pincode: 462001
    },

    marks: [85, 90.5, 78, 88],

    languages: ["Java", "JavaScript", "Python"]
};

studentOutput.innerHTML += `<h3>Student Profile</h3>`;

studentOutput.innerHTML += `<p><b>Name:</b> ${student.name}</p>`;
studentOutput.innerHTML += `<p><b>Middle Name:</b> ${student.middleName}</p>`;
studentOutput.innerHTML += `<p><b>Age:</b> ${student.age}</p>`;
studentOutput.innerHTML += `<p><b>Course:</b> ${student.course}</p>`;
studentOutput.innerHTML += `<p><b>City:</b> ${student.city}</p>`;
studentOutput.innerHTML += `<p><b>Fees Paid:</b> ${student.hasPaidFees}</p>`;

studentOutput.innerHTML += `<h3>Student Address</h3>`;
studentOutput.innerHTML += `<p>City: ${student.address.city}</p>`;
studentOutput.innerHTML += `<p>State: ${student.address.state}</p>`;
studentOutput.innerHTML += `<p>Pincode: ${student.address.pincode}</p>`;

studentOutput.innerHTML += `<h3>Student Marks</h3>`;
studentOutput.innerHTML += `<p>${student.marks.join(", ")}</p>`;

studentOutput.innerHTML += `<h3>Programming Languages</h3>`;
studentOutput.innerHTML += `<p>${student.languages.join(", ")}</p>`;


// Assignment 2: Course and Student Records JSON Dataset

let institute = {
    instituteName: "Raj Institute Of Coding & Robotics",

    courses: [
        {
            title: "Java Full Stack",
            duration: "6 Months",
            fee: 25000,

            students: [
                {
                    name: "Nikhil",
                    age: 23,
                    marks: [85, 90, 88],

                    details: {
                        city: "Bhopal",
                        department: "CSE"
                    },

                    isEnrolled: true,
                    certificateDate: null
                },

                {
                    name: "Rahul",
                    age: 22,
                    marks: [78, 82.5, 90],

                    details: {
                        city: "Indore",
                        department: "IT"
                    },

                    isEnrolled: true,
                    certificateDate: null
                }
            ]
        },

        {
            title: "MERN Stack Development",
            duration: "5 Months",
            fee: 20000,

            students: [
                {
                    name: "Aman",
                    age: 21,
                    marks: [80, 85, 92],

                    details: {
                        city: "Jabalpur",
                        department: "CSE"
                    },

                    isEnrolled: true,
                    certificateDate: null
                },

                {
                    name: "Rohit",
                    age: 23,
                    marks: [75, 88, 84],

                    details: {
                        city: "Bhopal",
                        department: "ECE"
                    },

                    isEnrolled: false,
                    certificateDate: null
                }
            ]
        }
    ]
};

courseOutput.innerHTML += `<h3>Institute Name</h3>`;
courseOutput.innerHTML += `<p>${institute.instituteName}</p>`;

institute.courses.forEach(function(course) {

    courseOutput.innerHTML += `<hr>`;
    courseOutput.innerHTML += `<h3>Course: ${course.title}</h3>`;

    courseOutput.innerHTML += `<p><b>Duration:</b> ${course.duration}</p>`;
    courseOutput.innerHTML += `<p><b>Course Fee:</b> ₹${course.fee}</p>`;

    course.students.forEach(function(student) {

        courseOutput.innerHTML += `<h4>Student Details</h4>`;

        courseOutput.innerHTML += `<p><b>Name:</b> ${student.name}</p>`;
        courseOutput.innerHTML += `<p><b>Age:</b> ${student.age}</p>`;

        courseOutput.innerHTML += `<p><b>Marks:</b> ${student.marks.join(", ")}</p>`;

        courseOutput.innerHTML += `<p><b>City:</b> ${student.details.city}</p>`;

        courseOutput.innerHTML += `<p><b>Department:</b> ${student.details.department}</p>`;

        courseOutput.innerHTML += `<p><b>Enrolled:</b> ${student.isEnrolled}</p>`;

        courseOutput.innerHTML += `<p><b>Certificate Date:</b> ${student.certificateDate}</p>`;
    });
});
