"use strict";

const employeeForm = document.getElementById("employee-form");
const dateOfBirthInput = document.getElementById("date-of-birth");
const phoneInput = document.getElementById("phone");
const successMessage = document.getElementById("success-message");
const dismissMessageButton = document.getElementById("dismiss-message");
let successMessageTimer;

// A date of birth cannot be today or a date in the future.
const today = new Date();
const localToday = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, "0"), String(today.getDate()).padStart(2, "0")].join("-");
dateOfBirthInput.max = localToday;

function validatePhoneNumber(value) {
    // Allow digits, spaces, parentheses, hyphens, and one optional leading plus sign.
    const cleaned = value.trim();
    if (!/^\+?[0-9\s()-]+$/.test(cleaned)) return false;

    const digitsOnly = cleaned.replace(/\D/g, "");
    return digitsOnly.length >= 7 && digitsOnly.length <= 15;
}

function showSuccessMessage() {
    window.clearTimeout(successMessageTimer);
    successMessage.hidden = false;
    successMessageTimer = window.setTimeout(() => {
        successMessage.hidden = true;
    }, 3000);
}

function hideSuccessMessage() {
    window.clearTimeout(successMessageTimer);
    successMessage.hidden = true;
}

function validateForm() {
    // Use built-in required, email, and pattern validation first.
    const phoneIsValid = validatePhoneNumber(phoneInput.value);
    phoneInput.setCustomValidity(phoneIsValid ? "" : "Enter a valid phone number with 7–15 digits.");

    const dobIsValid = Boolean(dateOfBirthInput.value) && dateOfBirthInput.value <= dateOfBirthInput.max;
    dateOfBirthInput.setCustomValidity(dobIsValid ? "" : "Enter a valid date that is not in the future.");

    const isValid = employeeForm.checkValidity();
    employeeForm.classList.add("was-validated");
    return isValid;
}

phoneInput.addEventListener("input", () => phoneInput.setCustomValidity(""));
dateOfBirthInput.addEventListener("change", () => dateOfBirthInput.setCustomValidity(""));

employeeForm.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (!validateForm()) {
        const firstInvalidField = employeeForm.querySelector(":invalid");
        if (firstInvalidField) firstInvalidField.focus();
        return;
    }

    // The activity asks for a success message and form reset; no backend/database is specified.
    showSuccessMessage();
    employeeForm.reset();
    employeeForm.classList.remove("was-validated");
    phoneInput.setCustomValidity("");
    dateOfBirthInput.setCustomValidity("");
});

employeeForm.addEventListener("reset", () => {
    // Clear validation styling when the user presses Reset manually.
    window.setTimeout(() => employeeForm.classList.remove("was-validated"), 0);
});

dismissMessageButton.addEventListener("click", hideSuccessMessage);
