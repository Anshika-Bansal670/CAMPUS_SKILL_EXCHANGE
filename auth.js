document.addEventListener('DOMContentLoaded', function () {
    const currentUser = localStorage.getItem('currentUser');
    const currentPage = window.location.pathname.split('/').pop();

    if (currentUser && (currentPage === 'login.html' || currentPage === 'signup.html')) {
        window.location.href = 'index.html';
    }
});

async function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (!email || !password) {
        showToast('error', 'Error', 'Please fill all fields');
        return;
    }

    try {
        const res = await fetch("http://localhost:5002/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        const data = await res.json();

        if (data.token) {
            localStorage.setItem("token", data.token);
            localStorage.setItem("currentUser", JSON.stringify(data.user));

            showToast('success', 'Success', 'Login successful');

            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);

        } else {
            showToast('error', 'Error', data.message || data.error);
        }

    } catch (error) {
        console.log(error);
        showToast('error', 'Error', 'Server not responding');
    }
}

async function handleSignup(event) {
    event.preventDefault();

    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    const fullName = firstName + " " + lastName;

    try {
        const res = await fetch("http://localhost:5002/api/auth/signup", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: fullName,
                email,
                password,
                role: "student"
            })
        });

        const data = await res.json();

        if (res.ok) {
            showToast('success', 'Success', 'Signup successful');

            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1500);

        } else {
            showToast('error', 'Error', data.message || data.error);
        }

    } catch (error) {
        console.log(error);
        showToast('error', 'Error', 'Server not responding');
    }
}

function handleLogout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('token');
    window.location.href = 'login.html';
}

function getCurrentUser() {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
}

function requireAuth() {
    const user = localStorage.getItem('currentUser');

    if (!user) {
        window.location.href = 'login.html';
    }

    return JSON.parse(user);
}

function showToast(type, title, message) {
    const toast = document.getElementById('toast');

    if (!toast) {
        alert(message);
        return;
    }

    const toastTitle = document.getElementById('toastTitle');
    const toastMessage = document.getElementById('toastMessage');

    toast.className = 'toast show ' + type;
    toastTitle.textContent = title;
    toastMessage.textContent = message;

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

window.handleLogin = handleLogin;
window.handleSignup = handleSignup;
window.handleLogout = handleLogout;
window.getCurrentUser = getCurrentUser;
window.requireAuth = requireAuth;
window.showToast = showToast;