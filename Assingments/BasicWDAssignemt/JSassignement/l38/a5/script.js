
let studentList = document.getElementById("studentList");

studentList.addEventListener("click", function(event) {
    if (event.target.matches("li")) {
        document.getElementById("studentMessage").innerHTML =
            "You selected " + event.target.innerHTML;
    }
});

let taskList = document.getElementById("taskList");

taskList.addEventListener("click", function(event) {
    if (event.target.matches("li")) {
        document.getElementById("taskMessage").innerHTML =
            "Selected Task: " + event.target.innerHTML;
    }
});

document.getElementById("addTask").addEventListener("click", function() {
    let newTask = document.createElement("li");
    newTask.innerHTML = "New Course Task";
    taskList.append(newTask);
});
