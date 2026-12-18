
let studentAPI = "https://jsonplaceholder.typicode.com/users";

let studentRequest = fetch(studentAPI);

console.log("Student request initiated");
console.log(studentRequest);

let directRequest = fetch("https://jsonplaceholder.typicode.com/posts");

console.log("Direct student resource request initiated");
console.log(directRequest);


let courseURL = "https://jsonplaceholder.typicode.com/posts";
let weatherURL = "https://api.open-meteo.com/v1/forecast?latitude=23.25&longitude=77.41&current=temperature_2m";

let courseRequest = fetch(courseURL);
console.log("Course request initiated");

let weatherRequest = fetch(weatherURL);
console.log("Weather request initiated");

console.log("Other JavaScript statements are running");

console.log("Course Request:", courseRequest);
console.log("Weather Request:", weatherRequest);

console.log("Both requests have been started");
