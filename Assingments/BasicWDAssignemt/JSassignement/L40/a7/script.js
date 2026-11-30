
let studentOutput = document.getElementById("studentOutput");
let courseOutput = document.getElementById("courseOutput");

function showStudent(title, value) {
    studentOutput.innerHTML += `<p><b>${title}:</b> ${value}</p>`;
}

function showCourse(title, value) {
    courseOutput.innerHTML += `<p><b>${title}:</b> ${value}</p>`;
}


// Assignment 1: Student Records Management System

let students = [
    {
        name: "Nikhil",
        course: "CSE",
        address: {
            city: "Bhopal",
            state: "Madhya Pradesh"
        },
        marks: [85, 90, 78]
    },
    {
        name: "Rahul",
        course: "IT",
        address: {
            city: "Indore",
            state: "Madhya Pradesh"
        },
        marks: [80, 75, 88]
    },
    {
        name: "Aman",
        course: "ECE",
        address: {
            city: "Jabalpur",
            state: "Madhya Pradesh"
        },
        marks: [70, 82, 90]
    }
];


// Display Selected Student Details

showStudent("Student Name", students[0].name);
showStudent("Course", students[0].course);
showStudent("City", students[0].address.city);
showStudent("State", students[0].address.state);


// Display Specific Student Mark

showStudent("Nikhil First Mark", students[0].marks[0]);


// Update Nested City and Add Pincode

students[0].address.city = "Indore";
students[0].address.pincode = 462001;

showStudent("Updated City", students[0].address.city);
showStudent("Pincode", students[0].address.pincode);


// Update Student Marks

students[0].marks[1] = 95;

showStudent("Updated Nikhil Marks", students[0].marks.join(", "));


// Add New Mark Using Push

students[1].marks.push(92);

showStudent("Updated Rahul Marks", students[1].marks.join(", "));


// Display All Updated Student Records

showStudent("All Updated Student Records", JSON.stringify(students));


// Assignment 2: Course and Student Enrollment Manager

let institute = {
    name: "Raj Institute Of Coding & Robotics",

    courses: [
        {
            title: "Java Full Stack",
            students: ["Nikhil", "Rahul", "Aman"]
        },
        {
            title: "MERN Stack",
            students: ["Rohit", "Karan", "Vikas"]
        }
    ]
};


// Display Institute and Course Details

showCourse("Institute Name", institute.name);

showCourse("First Course", institute.courses[0].title);
showCourse("Second Course", institute.courses[1].title);

showCourse("Selected Student", institute.courses[0].students[0]);


// Add New Student to Course

institute.courses[0].students.push("Ankit");

showCourse("Updated Java Full Stack Students",
    institute.courses[0].students.join(", ")
);


// Product Information

let products = [
    {
        name: "Laptop",
        details: {
            price: 55000,
            stock: 10
        }
    },
    {
        name: "Mobile",
        details: {
            price: 20000,
            stock: 15
        }
    }
];


// Display Product Price

showCourse("Laptop Price", products[0].details.price);


// Update Product Stock

products[1].details.stock = 20;

showCourse("Updated Mobile Stock", products[1].details.stock);


// Product with Nested Specifications

let product = {
    name: "Headphones",
    specifications: {
        colors: ["Black", "White", "Blue"]
    }
};


// Update Color Using Array Index

product.specifications.colors[1] = "Red";

showCourse("Product Name", product.name);
showCourse("Updated Product Colors",
    product.specifications.colors.join(", ")
);


// Display All Updated Information

showCourse("Updated Course Information", JSON.stringify(institute.courses));
showCourse("Updated Products", JSON.stringify(products));
showCourse("Updated Product Specifications", JSON.stringify(product));
