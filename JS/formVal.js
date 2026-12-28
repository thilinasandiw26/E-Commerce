const name = document.getElementById('name');
const email = document.getElementById('email');
const LoginEmail = document.getElementById('loginEmail');
const password = document.getElementById('newPassword');
const form = document.getElementById('signUpForm');
const loginForm = document.getElementById('LoginForm');

const container = document.querySelector('.container');
const registerBtn = document.querySelector('.register-btn');
const loginBtn = document.querySelector('.login-btn');

registerBtn.addEventListener('click', ()=>{ container.classList.add('active');});

loginBtn.addEventListener('click', ()=>{container.classList.remove('active');});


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

function validateEmail(input, errorId) {
    const val = input.value.trim();
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!val) {
        setError(input, errorId, 'Email is required.');
        return false;
    }
    if (!pattern.test(val)) {
        setError(input, errorId, 'Enter a valid email address.');
        return false;
    }
    setError(input, errorId, '');
    return true;
}

function validatePassword() {
    const val = password.value;
    const pattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;
    if (!val) {
        setError(password, 'passwordError', 'Password is required.');
        return false;
    }
    if (!pattern.test(val)) {
        setError(password,'passwordError','Invalid Password.');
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

LoginEmail.addEventListener('blur', () => validateEmail(LoginEmail,'loginEmailError'));
name.addEventListener('blur', validateName);
email.addEventListener('blur', () => validateEmail(email,'emailError'));
password.addEventListener('blur', validatePassword);


form.addEventListener('submit', (e) => {
    const isNameValid = validateName();
    const isEmailValid = validateEmail(email,'emailError');
    const isPasswordValid = validatePassword();

    if (!isNameValid || !isEmailValid || !isPasswordValid) {
        e.preventDefault();
    }
});

loginForm.addEventListener('submit', (e) => {
    const isEmailValid = validateEmail(LoginEmail,'loginEmailError');

    if (!isEmailValid) {
        e.preventDefault();
    }
});