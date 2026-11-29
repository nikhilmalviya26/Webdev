
document.getElementById("grandparent").addEventListener("click", function() {
    console.log("Grandparent clicked");
}, true);

document.getElementById("parent").addEventListener("click", function() {
    console.log("Parent clicked");
}, true);

document.getElementById("child").addEventListener("click", function() {
    console.log("Child clicked");
});

document.getElementById("captureGrandparent").addEventListener("click", function() {
    console.log("Grandparent capturing");
}, { capture: true });

document.getElementById("captureParent").addEventListener("click", function() {
    console.log("Parent capturing");
}, { capture: true });

document.getElementById("captureChild").addEventListener("click", function() {
    console.log("Child clicked");
});

document.getElementById("bubbleGrandparent").addEventListener("click", function() {
    console.log("Grandparent bubbling");
});

document.getElementById("bubbleParent").addEventListener("click", function() {
    console.log("Parent bubbling");
});

document.getElementById("bubbleChild").addEventListener("click", function() {
    console.log("Child clicked");
});
