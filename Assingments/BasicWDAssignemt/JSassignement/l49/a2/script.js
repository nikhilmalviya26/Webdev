
function getStudentData() {
    return new Promise(function(resolve, reject) {
        let studentAvailable = true;

        if (studentAvailable) {
            resolve("Student Name: Nikhil, Marks: 85");
        } else {
            reject("Student information is unavailable");
        }
    });
}

async function displayStudentData() {
    try {
        let data = await getStudentData();
        console.log(data);
    } catch(error) {
        console.log("Error:", error);
    }
}

displayStudentData();


function loadCourseInformation() {
    return new Promise(function(resolve, reject) {
        let courseAvailable = true;

        if (courseAvailable) {
            resolve("Course information loaded successfully");
        } else {
            reject("Course information could not be loaded");
        }
    });
}

async function displayCourseInformation() {
    try {
        let course = await loadCourseInformation();
        console.log(course);
    } catch(error) {
        console.log("Error:", error);
    } finally {
        console.log("Course loading operation finished.");
    }
}

displayCourseInformation();
