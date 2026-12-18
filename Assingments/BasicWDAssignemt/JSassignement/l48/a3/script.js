
let studentName = "Nikhil";

let studentPromise = new Promise(function(resolve, reject) {
    if (studentName) {
        resolve("Student information is ready");
    } else {
        reject("Student information is unavailable");
    }
});

console.log("Student Promise:", studentPromise);
console.log("Student Promise Type:", typeof studentPromise);


let courseName = "JavaScript";

let resultPromise = new Promise(function(resolve, reject) {
    if (courseName) {
        resolve("Course result is ready");
    } else {
        reject("Course result is not available");
    }
});

console.log("Course Name:", courseName);
console.log("Result Promise:", resultPromise);
console.log("Course Name Type:", typeof courseName);
console.log("Result Promise Type:", typeof resultPromise);


let coursePromise = new Promise(function(resolve, reject) {
    if (courseName) {
        resolve("Course information is ready");
    } else {
        reject("Course information is unavailable");
    }
});

console.log("Course Promise:", coursePromise);
