
let numberButton = document.getElementById("generateNumber");
let activityButton = document.getElementById("generateActivity");

let numberOutput = document.getElementById("numberOutput");
let activityOutput = document.getElementById("activityOutput");

numberButton.addEventListener("click", function() {

    numberOutput.innerHTML = "";

    let randomDecimal = Math.random();

    let decimal100 = Math.random() * 100;

    let randomInteger = Math.floor(Math.random() * 10);

    let integer1To10 = Math.floor(Math.random() * 10) + 1;

    numberOutput.innerHTML += `<p>Random Decimal (0 to 1): ${randomDecimal}</p>`;

    numberOutput.innerHTML += `<p>Random Decimal (0 to 100): ${decimal100}</p>`;

    numberOutput.innerHTML += `<p>Random Integer (0 to 9): ${randomInteger}</p>`;

    numberOutput.innerHTML += `<p>Random Integer (1 to 10): ${integer1To10}</p>`;

});


activityButton.addEventListener("click", function() {

    activityOutput.innerHTML = "";

    let activity1 = Math.floor(Math.random() * (15 - 5 + 1)) + 5;

    let activity2 = Math.floor(Math.random() * (15 - 5)) + 5;

    let decimalRange = Math.random() * (20 - 10) + 10;

    activityOutput.innerHTML += `<p>Random Integer (5 to 15): ${activity1}</p>`;

    activityOutput.innerHTML += `<p>Random Integer (5 to 14): ${activity2}</p>`;

    activityOutput.innerHTML += `<p>Random Decimal (10 to 20): ${decimalRange}</p>`;

});
