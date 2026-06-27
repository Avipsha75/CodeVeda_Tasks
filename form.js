const form = document.getElementById('signupForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const passwordInput = document.getElementById('password');
const confirmInput = document.getElementById('confirmPassword');
const submitBtn = document.getElementById('submitBtn');
const successMessage = document.getElementById('successMessage');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const phoneError = document.getElementById('phoneError');
const passwordError = document.getElementById('passwordError');
const confirmError = document.getElementById('confirmError');


function validateName() {
    const value = nameInput.value.trim();
    if (value.length < 2) {
        nameInput.classList.add('error');
        nameInput.classList.remove('success');
        nameError.textContent = '❌ Name must be at least 2 characters';
        return false;
    } else {
        nameInput.classList.remove('error');
        nameInput.classList.add('success');
        nameError.textContent = '✅ Valid name';
        return true;
    }
}

function validateEmail() {
    const value = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
        emailInput.classList.add('error');
        emailInput.classList.remove('success');
        emailError.textContent = '❌ Enter a valid email (e.g., name@email.com)';
        return false;
    } else {
        emailInput.classList.remove('error');
        emailInput.classList.add('success');
        emailError.textContent = '✅ Valid email';
        return true;
    }
}

function validatePhone() {
    const value = phoneInput.value.trim();
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(value)) {
        phoneInput.classList.add('error');
        phoneInput.classList.remove('success');
        phoneError.textContent = '❌ Enter a valid 10-digit phone number';
        return false;
    } else {
        phoneInput.classList.remove('error');
        phoneInput.classList.add('success');
        phoneError.textContent = '✅ Valid phone number';
        return true;
    }
}

function validatePassword() {
    const value = passwordInput.value;
    if (value.length < 6) {
        passwordInput.classList.add('error');
        passwordInput.classList.remove('success');
        passwordError.textContent = '❌ Password must be at least 6 characters';
        return false;
    } else {
        passwordInput.classList.remove('error');
        passwordInput.classList.add('success');
        passwordError.textContent = '✅ Strong password';
        return true;
    }
}

function validateConfirm() {
    const password = passwordInput.value;
    const confirm = confirmInput.value;
    if (password !== confirm || confirm === '') {
        confirmInput.classList.add('error');
        confirmInput.classList.remove('success');
        confirmError.textContent = '❌ Passwords do not match';
        return false;
    } else {
        confirmInput.classList.remove('error');
        confirmInput.classList.add('success');
        confirmError.textContent = '✅ Passwords match';
        return true;
    }
}

nameInput.addEventListener('input', validateName);
emailInput.addEventListener('input', validateEmail);
phoneInput.addEventListener('input', validatePhone);
passwordInput.addEventListener('input', function() {
    validatePassword();
    if (confirmInput.value) validateConfirm();
});
confirmInput.addEventListener('input', validateConfirm);

nameInput.addEventListener('blur', validateName);
emailInput.addEventListener('blur', validateEmail);
phoneInput.addEventListener('blur', validatePhone);
passwordInput.addEventListener('blur', validatePassword);
confirmInput.addEventListener('blur', validateConfirm);

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    const isPasswordValid = validatePassword();
    const isConfirmValid = validateConfirm();

    if (isNameValid && isEmailValid && isPhoneValid && isPasswordValid && isConfirmValid) {
        const displayName = document.getElementById('displayName');
        displayName.textContent = nameInput.value.trim();
        
        form.style.display = 'none';
        successMessage.style.display = 'block';
        
        submitBtn.disabled = true;
    } else {
        const firstError = document.querySelector('.input-group input.error');
        if (firstError) {
            firstError.focus();
        }
    }
});

console.log('✅ Interactive Form loaded successfully!');