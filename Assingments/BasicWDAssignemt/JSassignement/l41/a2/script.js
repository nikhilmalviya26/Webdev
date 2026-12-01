
let courseFees = {
    Java: 12000,
    Python: 10000,
    WebDevelopment: 15000,
    DataScience: 20000
};

function analyzeFees() {

    let courses = Object.keys(courseFees);
    let fees = Object.values(courseFees);
    let entries = Object.entries(courseFees);

    let totalFee = fees.reduce((total, fee) => total + fee, 0);

    let averageFee = totalFee / courses.length;

    let result = `
        <h3>Course Names</h3>
        ${courses.join(", ")}

        <hr>

        <h3>Fee Details</h3>
        First Fee: ₹${fees[0]}<br>
        Total Fee Values: ${fees.length}<br>

        <hr>

        <h3>Individual Course Fees</h3>
    `;

    for (let [course, fee] of entries) {
        result += `${course}: ₹${fee}<br>`;
    }

    result += `
        <hr>
        <h3>Final Summary</h3>
        Total Courses: ${courses.length}<br>
        Total Fees: ₹${totalFee}<br>
        Average Fee: ₹${averageFee}
    `;

    document.getElementById("output").innerHTML = result;
}
