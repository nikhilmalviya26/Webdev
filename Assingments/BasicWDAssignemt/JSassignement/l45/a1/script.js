
const languageKey = "ricr_language";
const themeKey = "ricr_theme";

const languageInput = document.getElementById("language");
const themeInput = document.getElementById("theme");
const preferenceOutput = document.getElementById("preferenceOutput");

document.getElementById("savePreferences").addEventListener("click", function() {
    localStorage.setItem(languageKey, languageInput.value);
    localStorage.setItem(themeKey, themeInput.value);

    preferenceOutput.innerHTML = "<p>Preferences saved successfully!</p>";
    console.log("Preferences Saved");
});

document.getElementById("loadPreferences").addEventListener("click", function() {
    const language = localStorage.getItem(languageKey);
    const theme = localStorage.getItem(themeKey);

    preferenceOutput.innerHTML = `
        <h3>Saved Preferences</h3>
        <p>Language: ${language === null ? "Language preference not found." : language}</p>
        <p>Theme: ${theme === null ? "Theme preference not found." : theme}</p>
    `;

    console.log("Language:", language);
    console.log("Theme:", theme);
});

document.getElementById("removeTheme").addEventListener("click", function() {
    localStorage.removeItem(themeKey);

    preferenceOutput.innerHTML = "<p>Theme preference removed.</p>";
    console.log("Theme Removed");
});

document.getElementById("clearPreferences").addEventListener("click", function() {
    localStorage.removeItem(languageKey);
    localStorage.removeItem(themeKey);

    preferenceOutput.innerHTML = "<p>All exercise preferences cleared.</p>";
    console.log("Preferences Cleared");
});


const lessonKey = "ricr_lesson";
const stepKey = "ricr_step";

const lessonInput = document.getElementById("lesson");
const stepInput = document.getElementById("step");
const progressOutput = document.getElementById("progressOutput");

document.getElementById("saveProgress").addEventListener("click", function() {
    sessionStorage.setItem(lessonKey, lessonInput.value);
    sessionStorage.setItem(stepKey, Number(stepInput.value));

    progressOutput.innerHTML = "<p>Course progress saved successfully!</p>";
    console.log("Progress Saved");
});

document.getElementById("restoreProgress").addEventListener("click", function() {
    const lesson = sessionStorage.getItem(lessonKey);
    const step = sessionStorage.getItem(stepKey);

    progressOutput.innerHTML = `
        <h3>Restored Course Progress</h3>
        <p>Lesson: ${lesson === null ? "Lesson not found." : lesson}</p>
        <p>Activity Step: ${step === null ? "Step not found." : step}</p>
        <p>Step Data Type: ${step === null ? "Not available" : typeof step}</p>
    `;

    console.log("Lesson:", lesson);
    console.log("Activity Step:", step);
    console.log("Step Type:", typeof step);
});

document.getElementById("removeProgress").addEventListener("click", function() {
    sessionStorage.removeItem(stepKey);

    progressOutput.innerHTML = "<p>Activity step removed.</p>";
    console.log("Activity Step Removed");
});

document.getElementById("clearSession").addEventListener("click", function() {
    sessionStorage.removeItem(lessonKey);
    sessionStorage.removeItem(stepKey);

    progressOutput.innerHTML = "<p>Exercise session data cleared.</p>";
    console.log("Session Data Cleared");
});
