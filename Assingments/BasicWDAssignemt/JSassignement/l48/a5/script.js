
let marksPromise = new Promise(function(resolve, reject) {
    let marks = 85;

    if (marks) {
        resolve(marks);
    } else {
        reject("Student marks are unavailable");
    }
});

marksPromise.then(function(marks) {
    console.log("Student marks:", marks);
});

let failedMarksPromise = new Promise(function(resolve, reject) {
    reject("Student marks are unavailable");
});

failedMarksPromise.then((marks) => {
    console.log("Student marks:", marks);
}).catch(function(error) {
    console.log("Error:", error);
});


let coursePromise = new Promise(function(resolve, reject) {
    let courseAvailable = true;

    if (courseAvailable) {
        resolve("Course information loaded");
    } else {
        reject("Course information unavailable");
    }
});

coursePromise.then((message) => {
    console.log(message);
});

let failedCoursePromise = new Promise(function(resolve, reject) {
    reject("Course information unavailable");
});

failedCoursePromise.then((message) => {
    console.log(message);
}).catch(function(error) {
    console.log("Please try again:", error);
});
