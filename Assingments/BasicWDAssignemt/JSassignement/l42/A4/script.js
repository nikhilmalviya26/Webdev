
const studentName = "Nikhil";
const courseName = "Full Stack Development";
const instructorName = "Raj Sharma";
const completedClasses = 25;
const totalClasses = 40;
const city = "Bhopal";

const welcomeMessage = `Welcome ${studentName}! You are successfully enrolled in ${courseName}.`;

const concatenationMessage = "Hello " + studentName + ", your instructor is " + instructorName + ".";

const templateMessage = `Hello ${studentName}, your instructor is ${instructorName}.`;

const studentDetails = `Student: ${studentName}
Course: ${courseName}
Instructor: ${instructorName}
Completed Classes: ${completedClasses}
Remaining Classes: ${totalClasses - completedClasses}
City: ${city.toUpperCase()}`;

console.log(welcomeMessage);
console.log(concatenationMessage);
console.log(templateMessage);
console.log(`Completed Classes: ${completedClasses}, Remaining Classes: ${totalClasses - completedClasses}`);
console.log(studentDetails);

document.getElementById("welcomeOutput").innerHTML = `
    <p>${welcomeMessage}</p>
    <p>${concatenationMessage}</p>
    <p>${templateMessage}</p>
    <p>Completed Classes: ${completedClasses}</p>
    <p>Remaining Classes: ${totalClasses - completedClasses}</p>
    <p>City: ${city.toUpperCase()}</p>
    <h3>Student Summary</h3>
    <pre>${studentDetails}</pre>
`;


const course = "Java Programming";
const feePerStudent = 8000;
const enrolledStudents = 10;
const discountPerStudent = 500;

const totalFee = feePerStudent * enrolledStudents;
const totalDiscount = discountPerStudent * enrolledStudents;
const finalAmount = totalFee - totalDiscount;

const courseInformation = `Course: ${course}
Fee Per Student: ₹${feePerStudent}
Enrolled Students: ${enrolledStudents}`;

const receipt = `
========== COURSE FEE RECEIPT ==========

Course Name: ${course}
Fee Per Student: ₹${feePerStudent}
Enrolled Students: ${enrolledStudents}

Total Fee: ₹${feePerStudent * enrolledStudents}
Total Discount: ₹${discountPerStudent * enrolledStudents}
Final Payable Amount: ₹${totalFee - totalDiscount}

========================================
`;

const additionalMessage = "Thank you for choosing RICR!\nYour course enrollment is confirmed.\nHappy Learning!";

console.log(courseInformation);
console.log(receipt);
console.log(additionalMessage);

document.getElementById("receiptOutput").innerHTML = `
    <h3>Course Information</h3>
    <pre>${courseInformation}</pre>
    <h3>Course Fee Receipt</h3>
    <pre>${receipt}</pre>
    <h3>Additional Message</h3>
    <pre>${additionalMessage}</pre>
`;
