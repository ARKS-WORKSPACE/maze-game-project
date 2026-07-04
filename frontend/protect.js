const token = localStorage.getItem('authToken');

// If there is no token in local storage, the user is not authenticated
if (!token) {
    // Immediately redirect them back to the login page
    window.location.href = 'login.html';
}