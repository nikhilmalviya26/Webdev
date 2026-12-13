
function setCookie(name, value, attributes = "path=/") {
    document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; ${attributes}`;
}

function getCookie(name) {
    const cookies = document.cookie.split("; ");

    for (const cookie of cookies) {
        const [key, ...value] = cookie.split("=");

        if (decodeURIComponent(key) === name) {
            return decodeURIComponent(value.join("="));
        }
    }

    return null;
}

function deleteCookie(name) {
    setCookie(name, "", "path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT");
}


const languageInput = document.getElementById("language");
const themeInput = document.getElementById("theme");
const preferenceOutput = document.getElementById("preferenceOutput");

document.getElementById("savePreferences").addEventListener("click", function() {
    setCookie("ricr_language", languageInput.value);
    setCookie("ricr_theme", themeInput.value);

    preferenceOutput.innerHTML = "<p>Student preferences saved successfully!</p>";
});

document.getElementById("viewPreferences").addEventListener("click", function() {
    const language = getCookie("ricr_language");
    const theme = getCookie("ricr_theme");

    preferenceOutput.innerHTML = `
        <h3>Saved Preferences</h3>
        <p>Language: ${language === null ? "Not found" : language}</p>
        <p>Theme: ${theme === null ? "Not found" : theme}</p>
        <p>All Cookies: ${document.cookie || "No cookies found"}</p>
    `;
});

document.getElementById("updateTheme").addEventListener("click", function() {
    if (getCookie("ricr_theme") === null) {
        preferenceOutput.innerHTML = "<p>Theme cookie not found. Save preferences first.</p>";
        return;
    }

    setCookie("ricr_theme", themeInput.value);

    preferenceOutput.innerHTML = "<p>Theme cookie updated successfully!</p>";
});

document.getElementById("deleteTheme").addEventListener("click", function() {
    deleteCookie("ricr_theme");

    preferenceOutput.innerHTML = "<p>Theme cookie deleted successfully!</p>";
});


const courseOutput = document.getElementById("courseOutput");

document.getElementById("createCourse").addEventListener("click", function() {
    setCookie("ricr_course", "Java Programming");

    courseOutput.innerHTML = "<p>Course cookie created: Java Programming</p>";
});

document.getElementById("createActivity").addEventListener("click", function() {
    setCookie("ricr_activity", "Lesson 1", "path=/; max-age=3600");

    courseOutput.innerHTML = "<p>Temporary activity cookie created for 3600 seconds (1 hour).</p>";
});

document.getElementById("viewCookies").addEventListener("click", function() {
    courseOutput.innerHTML = `
        <h3>Available Cookies</h3>
        <p>${document.cookie || "No cookies found"}</p>
    `;
});

document.getElementById("updateCourse").addEventListener("click", function() {
    if (getCookie("ricr_course") === null) {
        courseOutput.innerHTML = "<p>Course cookie not found. Create it first.</p>";
        return;
    }

    setCookie("ricr_course", "Full Stack Development");

    courseOutput.innerHTML = "<p>Course cookie updated to Full Stack Development.</p>";
});

document.getElementById("expireCourse").addEventListener("click", function() {
    deleteCookie("ricr_course");

    courseOutput.innerHTML = "<p>Course cookie expired successfully.</p>";
});


document.getElementById("cookieInfo").innerHTML = `
    <p><b>expires:</b> Sets the date and time when a cookie expires.</p>
    <p><b>max-age:</b> Sets the cookie lifetime in seconds.</p>
    <p><b>path:</b> Defines which URL paths can access the cookie.</p>
    <p><b>Secure:</b> Sends the cookie only over secure HTTPS connections.</p>
    <p><b>HttpOnly:</b> Prevents JavaScript from accessing the cookie. It must be configured by the server.</p>
    <p><b>SameSite:</b> Controls whether cookies are sent with cross-site requests.</p>
`;

document.getElementById("storageComparison").innerHTML = `
    <p><b>Cookies:</b> Small data storage that can be automatically sent with matching HTTP requests.</p>
    <p><b>localStorage:</b> Stores data persistently in the browser. Data is not automatically sent with HTTP requests.</p>
    <p><b>sessionStorage:</b> Stores data for the current tab session. Data is not automatically sent with HTTP requests.</p>
`;
