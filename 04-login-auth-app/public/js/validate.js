// ---------- HELPER FUNCTIONS ----------
function showError(input, message) {
    const errorSpan = input.parentElement.querySelector(".error");
    errorSpan.innerText = message;
    errorSpan.style.display = "block";
}

function clearError(input) {
    const errorSpan = input.parentElement.querySelector(".error");
    errorSpan.innerText = "";
    errorSpan.style.display = "none";
}

function isEmailValid(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
}

// ---------- REGISTRATION VALIDATION ----------
function validateRegister() {
    let valid = true;

    const first = document.getElementById("first_name");
    const last = document.getElementById("last_name");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const country = document.getElementById("country");
    const gender = document.getElementsByName("gender");

    // Clear old errors
    [first, last, email, password, country].forEach(clearError);

    // First Name
    if (first.value.trim() === "") {
        showError(first, "First name is required");
        valid = false;
    }

    // Last Name
    if (last.value.trim() === "") {
        showError(last, "Last name is required");
        valid = false;
    }

    // Email
    if (!isEmailValid(email.value)) {
        showError(email, "Enter a valid email address");
        valid = false;
    }

    // Password
    if (password.value.length < 6) {
        showError(password, "Password must be at least 6 characters");
        valid = false;
    }

    // Country
    if (country.value === "") {
        showError(country, "Select your country");
        valid = false;
    }

    // Gender
    let genderSelected = false;
    gender.forEach(g => { if (g.checked) genderSelected = true; });
    if (!genderSelected) {
        alert("Please select your gender.");
        valid = false;
    }

    return valid;
}

// ---------- LOGIN VALIDATION ----------
function validateLogin() {
    let valid = true;

    const email = document.getElementById("login_email");
    const password = document.getElementById("login_password");

    clearError(email);
    clearError(password);

    if (!isEmailValid(email.value)) {
        showError(email, "Enter a valid email");
        valid = false;
    }

    if (password.value.trim() === "") {
        showError(password, "Password is required");
        valid = false;
    }

    return valid;
}
