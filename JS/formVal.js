const name = document.getElementById('name');
const email = document.getElementById('newEmail');
const password = document.getElementById('newPassword');
const confirmPassword = document.getElementById('confirmPassword');
const form = document.getElementById('signUpForm');

function setError(input, errorId, message) {
    const errorMessage = document.getElementById(errorId);
    errorMessage.textContent = message;
    if (message) {
        input.classList.add('error-input');
    } else {
        input.classList.remove('error-input');
    }
}

function validateName() {
    const val = name.value.trim();
    const pattern = /^[A-Za-z\s]{2,50}$/;
    if (!val) {
        setError(name, 'nameError', 'Name is required.');
        return false;
    }
    if (!pattern.test(val)) {
        setError(name, 'nameError', 'Name must be 2-50 characters and contain only letters.');
        return false;
    }
    setError(name, 'nameError', '');
    return true;
}

function validateEmail() {
    const val = email.value.trim();
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!val) {
        setError(email, 'emailError', 'Email is required.');
        return false;
    }
    if (!pattern.test(val)) {
        setError(email, 'emailError', 'Enter a valid email address.');
        return false;
    }
    setError(email, 'emailError', '');
    return true;
}

function validatePassword() {
    const val = password.value;
    // Requires: 8+ chars, 1 lowercase, 1 uppercase, 1 digit, 1 special character
    const pattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;
    if (!val) {
        setError(password, 'passwordError', 'Password is required.');
        return false;
    }
    if (!pattern.test(val)) {
        setError(
            password,
            'passwordError',
            'Password must be at least 8 characters and contain a lowercase letter, uppercase letter, digit, and special character.'
        );
        return false;
    }
    setError(password, 'passwordError', '');
    return true;
}

function validateConfirmPassword() {
    const val = confirmPassword.value;
    if (!val) {
        setError(confirmPassword, 'confirmError', 'Please confirm your password.');
        return false;
    }
    if (val !== password.value) {
        setError(confirmPassword, 'confirmError', 'Passwords do not match.');
        return false;
    }
    setError(confirmPassword, 'confirmError', '');
    return true;
}

email.addEventListener('blur', validateEmail);
password.addEventListener('blur', validatePassword);
confirmPassword.addEventListener('blur', validateConfirmPassword);
name.addEventListener('blur', validateName);

form.addEventListener('submit', (e) => {
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isConfirmValid = validateConfirmPassword();

    if (!isNameValid || !isEmailValid || !isPasswordValid || !isConfirmValid) {
        e.preventDefault();
    }
});