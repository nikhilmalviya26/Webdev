
function keyPressed() {
    document.getElementById("status").innerHTML = "A key was pressed!";
}

function keyReleased() {
    document.getElementById("release").innerHTML = "The key was released!";
}

function courseKeyDown() {
    document.getElementById("downStatus").innerHTML = "A key is pressed!";
}

function courseKeyUp() {
    document.getElementById("upStatus").innerHTML = "A key is released!";
}
