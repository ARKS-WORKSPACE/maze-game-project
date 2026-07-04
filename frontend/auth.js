const API_URL = 'http://localhost:3000/api/auth';

const registerForm = document.getElementById('registerForm');
const loginForm = document.getElementById('loginForm');
const messageEl = document.getElementById('message');

if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const response = await fetch(`${API_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password }),
        });
        const data = await response.json();
        messageEl.textContent = data.message;
        if (response.ok) {
            messageEl.style.color = 'green';
            setTimeout(() => { window.location.href = 'login.html'; }, 2000);
        } else {
            messageEl.style.color = 'red';
        }
    });
}

if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });
        const data = await response.json();
        if (response.ok) {
            localStorage.setItem('authToken', data.token);
            messageEl.textContent = 'Login successful! Redirecting to game...';
            messageEl.style.color = 'green';
            setTimeout(() => { window.location.href = 'index.html'; }, 1000);
        } else {
            messageEl.textContent = data.message;
            messageEl.style.color = 'red';
        }
    });
}