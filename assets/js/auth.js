// Authentication JavaScript

// Check if user is already logged in
function checkAuth() {
    const user = localStorage.getItem('spiritualPathUser');
    const currentPage = window.location.pathname;

    const protectedPages = ['index.html', 'devotional.html', 'profile.html'];
    const authPages = ['login.html', 'signup.html'];

    if (user && authPages.some(page => currentPage.includes(page))) {
        window.location.href = '../index.html';
    } else if (!user && protectedPages.some(page => currentPage.includes(page))) {
        window.location.href = 'pages/login.html';
    }
}// Logout function
function logout() {
    if (confirm('Are you sure you want to sign out?')) {
        localStorage.removeItem('spiritualPathUser');
        showSuccessMessage('You have been signed out successfully.');
        setTimeout(() => {
            // Check if we're in a pages subfolder or root
            const isInPages = window.location.pathname.includes('/pages/');
            window.location.href = isInPages ? 'login.html' : 'pages/login.html';
        }, 1000);
    }
}

// Set up logout button
document.addEventListener('DOMContentLoaded', function () {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function (e) {
            e.preventDefault();
            logout();
        });
    }

    // Display user name in navbar
    const user = JSON.parse(localStorage.getItem('spiritualPathUser'));
    if (user) {
        const userName = document.getElementById('userName');
        if (userName) {
            userName.textContent = user.name;
        }

        // Update user avatar
        const userAvatar = document.getElementById('userAvatar');
        if (userAvatar) {
            userAvatar.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=4F46E5&color=fff`;
        }
    }
});

// Login Form Handler
if (document.getElementById('loginForm')) {
    document.getElementById('loginForm').addEventListener('submit', function (e) {
        e.preventDefault();

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const remember = document.getElementById('remember').checked;

        // Simple validation (in production, this would go to a backend)
        if (email && password.length >= 6) {
            const user = {
                name: email.split('@')[0],
                email: email,
                streak: 0,
                pathsCompleted: 0,
                joinedDate: new Date().toISOString()
            };

            localStorage.setItem('spiritualPathUser', JSON.stringify(user));

            // Show success message
            showSuccessMessage('Welcome back! Redirecting to dashboard...');

            setTimeout(() => {
                window.location.href = '../index.html';
            }, 1500);
        } else {
            showErrorMessage('Please enter valid credentials. Password must be at least 6 characters.');
        }
    });

    // Toggle password visibility
    document.getElementById('togglePassword').addEventListener('click', function () {
        const passwordInput = document.getElementById('password');
        const icon = this.querySelector('i');

        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        } else {
            passwordInput.type = 'password';
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        }
    });
}

// Signup Form Handler
if (document.getElementById('signupForm')) {
    const passwordInput = document.getElementById('password');
    const strengthBar = document.getElementById('strengthBar');
    const strengthText = document.getElementById('strengthText');

    // Password strength checker
    passwordInput.addEventListener('input', function () {
        const password = this.value;
        let strength = 0;

        if (password.length >= 8) strength += 25;
        if (password.match(/[a-z]/)) strength += 25;
        if (password.match(/[A-Z]/)) strength += 25;
        if (password.match(/[0-9]/)) strength += 25;

        strengthBar.style.width = strength + '%';

        if (strength <= 25) {
            strengthBar.style.background = '#ef4444';
            strengthText.textContent = 'Password strength: Weak';
            strengthText.style.color = '#ef4444';
        } else if (strength <= 50) {
            strengthBar.style.background = '#f59e0b';
            strengthText.textContent = 'Password strength: Fair';
            strengthText.style.color = '#f59e0b';
        } else if (strength <= 75) {
            strengthBar.style.background = '#10b981';
            strengthText.textContent = 'Password strength: Good';
            strengthText.style.color = '#10b981';
        } else {
            strengthBar.style.background = '#059669';
            strengthText.textContent = 'Password strength: Strong';
            strengthText.style.color = '#059669';
        }
    });

    document.getElementById('signupForm').addEventListener('submit', function (e) {
        e.preventDefault();

        const fullName = document.getElementById('fullName').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const terms = document.getElementById('terms').checked;

        // Validation
        if (!terms) {
            showErrorMessage('Please agree to the Terms & Conditions');
            return;
        }

        if (password !== confirmPassword) {
            showErrorMessage('Passwords do not match');
            return;
        }

        if (password.length < 8) {
            showErrorMessage('Password must be at least 8 characters long');
            return;
        }

        // Create user account
        const user = {
            name: fullName,
            email: email,
            phone: phone,
            streak: 0,
            pathsCompleted: 0,
            joinedDate: new Date().toISOString()
        };

        localStorage.setItem('spiritualPathUser', JSON.stringify(user));

        showSuccessMessage('Account created successfully! Redirecting...');

        setTimeout(() => {
            window.location.href = '../index.html';
        }, 1500);
    });

    // Toggle password visibility
    document.getElementById('togglePassword').addEventListener('click', function () {
        const passwordInput = document.getElementById('password');
        const icon = this.querySelector('i');

        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        } else {
            passwordInput.type = 'password';
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        }
    });
}

// Demo Login
function demoLogin() {
    const user = {
        name: 'Sarah',
        email: 'demo@spiritualpath.org',
        streak: 12,
        pathsCompleted: 3,
        joinedDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString() // 30 days ago
    };

    localStorage.setItem('spiritualPathUser', JSON.stringify(user));

    showSuccessMessage('Logged in as Demo User! Redirecting...');

    setTimeout(() => {
        window.location.href = '../index.html';
    }, 1000);
}

// Success Message
function showSuccessMessage(message) {
    const alert = document.createElement('div');
    alert.className = 'alert alert-success position-fixed top-0 start-50 translate-middle-x mt-3 animate__animated animate__fadeInDown';
    alert.style.zIndex = '9999';
    alert.innerHTML = `<i class="fas fa-check-circle me-2"></i>${message}`;
    document.body.appendChild(alert);

    setTimeout(() => {
        alert.classList.remove('animate__fadeInDown');
        alert.classList.add('animate__fadeOutUp');
        setTimeout(() => alert.remove(), 500);
    }, 3000);
}

// Error Message
function showErrorMessage(message) {
    const alert = document.createElement('div');
    alert.className = 'alert alert-danger position-fixed top-0 start-50 translate-middle-x mt-3 animate__animated animate__fadeInDown';
    alert.style.zIndex = '9999';
    alert.innerHTML = `<i class="fas fa-exclamation-circle me-2"></i>${message}`;
    document.body.appendChild(alert);

    setTimeout(() => {
        alert.classList.remove('animate__fadeInDown');
        alert.classList.add('animate__fadeOutUp');
        setTimeout(() => alert.remove(), 500);
    }, 3000);
}

// Run auth check on page load
checkAuth();
