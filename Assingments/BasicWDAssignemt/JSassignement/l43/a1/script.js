
const studentForm = document.getElementById("studentForm");

studentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value;
    const email = document.getElementById("studentEmail").value;
    const course = document.getElementById("studentCourse").value;

    console.log("Student Registration Details");
    console.log("Name: " + name);
    console.log("Email: " + email);
    console.log("Course: " + course);

    document.getElementById("studentOutput").innerHTML = `
        <h3>Student Registration Details</h3>
        <p>Name: ${name}</p>
        <p>Email: ${email}</p>
        <p>Course: ${course}</p>
    `;
});


const courseEnquiryForm = document.getElementById("courseEnquiryForm");

courseEnquiryForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const formData = new FormData(courseEnquiryForm);

    const name = formData.get("visitorName");
    const email = formData.get("visitorEmail");
    const phone = formData.get("visitorPhone");
    const course = formData.get("interestedCourse");

    console.log("Course Enquiry Details");
    console.log("Name: " + name);
    console.log("Email: " + email);
    console.log("Phone: " + phone);
    console.log("Interested Course: " + course);

    let output = `
        <h3>Course Enquiry Details</h3>
        <p>Name: ${name}</p>
        <p>Email: ${email}</p>
        <p>Phone: ${phone}</p>
        <p>Interested Course: ${course}</p>
        <h3>All Form Data</h3>
    `;

    for (const [key, value] of formData.entries()) {
        console.log(key + ": " + value);
        output += `<p>${key}: ${value}</p>`;
    }

    document.getElementById("enquiryOutput").innerHTML = output;
});
