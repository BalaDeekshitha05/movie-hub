document.addEventListener('DOMContentLoaded', () => {
    const loginSection = document.getElementById('login-section');
    const registerSection = document.getElementById('register-section');
    const showRegisterLink = document.getElementById('show-register');
    const showLoginLink = document.getElementById('show-login');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');

    // Check if user is already logged in (for demo purposes)
    if (localStorage.getItem('loggedInUser')) {
        window.location.href = 'home.html';
    }

    showRegisterLink.addEventListener('click', (e) => {
        e.preventDefault();
        loginSection.style.display = 'none';
        registerSection.style.display = 'block';
    });

    showLoginLink.addEventListener('click', (e) => {
        e.preventDefault();
        registerSection.style.display = 'none';
        loginSection.style.display = 'block';
    });

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        // Basic validation and mock login
        if (email === 'user@example.com' && password === 'password') {
            localStorage.setItem('loggedInUser', email);
            alert('Login successful!');
            window.location.href = 'home.html';
        } else {
            alert('Invalid email or password.');
        }
    });

    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('registerName').value;
        const email = document.getElementById('registerEmail').value;
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        if (password !== confirmPassword) {
            alert('Passwords do not match!');
            return;
        }

        // Basic mock registration
        // In a real app, you'd send this to a server to create a new user
        localStorage.setItem('loggedInUser', email); // Auto-login after registration
        alert(`Registration successful for ${name}!`);
        window.location.href = 'home.html';
    });
});