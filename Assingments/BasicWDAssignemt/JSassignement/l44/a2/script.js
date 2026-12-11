
function calculateResult(marks) {
    if (marks < 0 || marks > 100) {
        throw new Error("Marks must be between 0 and 100.");
    }

    if (marks >= 40) {
        return "Pass";
    } else {
        return "Fail";
    }
}

const marksList = [85, 35, 60, 110, -5];

let marksOutput = "<h3>Student Marks Results</h3>";

marksList.forEach(marks => {
    try {
        const result = calculateResult(marks);

        console.log("Marks:", marks, "Result:", result);
        marksOutput += `<p>Marks: ${marks} - Result: ${result}</p>`;
    } catch (error) {
        console.error("Error:", error.message);

        marksOutput += `<p>Marks: ${marks} - Error: ${error.message}</p>`;
    } finally {
        console.log("Marks checking completed.");
    }
});

document.getElementById("marksOutput").innerHTML = marksOutput;


function calculateTotalFee(fee, students) {
    if (fee < 0 || students < 0) {
        throw new Error("Fee and student count cannot be negative.");
    }

    const totalFee = fee * students;

    return totalFee;
}

const feePerStudent = 5000;
const enrolledStudents = 10;

let feeOutput = "<h3>Course Fee Calculation</h3>";

console.log("Fee Per Student:", feePerStudent);
console.log("Enrolled Students:", enrolledStudents);

try {
    const total = calculateTotalFee(feePerStudent, enrolledStudents);

    console.log("Total Course Fee:", total);
    feeOutput += `<p>Fee Per Student: ₹${feePerStudent}</p>`;
    feeOutput += `<p>Enrolled Students: ${enrolledStudents}</p>`;
    feeOutput += `<p>Total Course Fee: ₹${total}</p>`;
} catch (error) {
    console.error("Error Name:", error.name);
    console.error("Error Message:", error.message);

    feeOutput += `<p>${error.name}: ${error.message}</p>`;
}

const invalidFee = -5000;
const invalidStudents = 10;

console.log("Testing Invalid Input");
console.log("Fee Per Student:", invalidFee);
console.log("Enrolled Students:", invalidStudents);

try {
    const total = calculateTotalFee(invalidFee, invalidStudents);

    console.log("Total Course Fee:", total);
} catch (error) {
    console.error("Error Name:", error.name);
    console.error("Error Message:", error.message);

    feeOutput += `<p>Invalid Input Error: ${error.message}</p>`;
}

const correctedFee = 6000;
const correctedStudents = 5;

console.log("Testing Corrected Input");
console.log("Fee Per Student:", correctedFee);
console.log("Enrolled Students:", correctedStudents);

try {
    const total = calculateTotalFee(correctedFee, correctedStudents);

    console.log("Corrected Total Course Fee:", total);

    feeOutput += `<h3>Corrected Course Fee</h3>`;
    feeOutput += `<p>Fee Per Student: ₹${correctedFee}</p>`;
    feeOutput += `<p>Enrolled Students: ${correctedStudents}</p>`;
    feeOutput += `<p>Total Course Fee: ₹${total}</p>`;
} catch (error) {
    console.error(error.message);
}

document.getElementById("feeOutput").innerHTML = feeOutput;
