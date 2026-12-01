
let student = {
    name: "Nikhil Malviya",
    age: 23,

    address: {
        city: "Bhopal",
        state: "Madhya Pradesh",
        pincode: 462022
    },

    course: {
        title: "B.Tech CSE",
        duration: "4 Years"
    }
};

function showProfile() {

    let cityProperty = "city";

    let result = `
        <h3>Student Information</h3>
        Name: ${student.name}<br>
        Age: ${student.age}<br>
        City: ${student.address.city}<br>
        State: ${student.address.state}<br>
        Course: ${student.course.title}<br>
        Pincode: ${student.address["pincode"]}<br>
        Duration: ${student.course["duration"]}<br>
        Dynamic City: ${student.address[cityProperty]}
        <hr>
    `;

    student.address.city = "Indore";
    student.address.state = "Madhya Pradesh";
    student.address.landmark = "Rajwada Palace";

    result += `
        <h3>Updated Address</h3>
        City: ${student.address.city}<br>
        State: ${student.address.state}<br>
        Pincode: ${student.address.pincode}<br>
        Landmark: ${student.address.landmark}
    `;

    document.getElementById("output").innerHTML = result;
}
