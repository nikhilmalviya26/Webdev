
let pendingPromise = new Promise(function(resolve, reject) {
});

let fulfilledPromise = new Promise(function(resolve, reject) {
    resolve("Student result prepared successfully");
});

let rejectedPromise = new Promise(function(resolve, reject) {
    reject("Student result could not be loaded");
});

console.log("Pending Promise:", pendingPromise);
console.log("Fulfilled Promise:", fulfilledPromise);
console.log("Rejected Promise:", rejectedPromise);


let submissionPromise = new Promise(function(resolve, reject) {
    resolve("Assignment submitted successfully");
});

let reviewPromise = new Promise(function(resolve, reject) {
    reject("Assignment review failed");
});

let processingPromise = new Promise(function(resolve, reject) {
});

let taskPromise = new Promise(function(resolve, reject) {
    resolve("Task completed successfully");
    reject("Task failed");
});

console.log("Submission Promise:", submissionPromise);
console.log("Review Promise:", reviewPromise);
console.log("Processing Promise:", processingPromise);
console.log("Task Promise:", taskPromise);

