document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registration-form');
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        // Get form values
        const fullName = document.getElementById('full-name').value;
        const email = document.getElementById('email').value;
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirm-password').value;

        // Simple validation
        if (password !== confirmPassword) {
            alert('Passwords do not match!');
            return;
        }

        // Send data to backend
        try {
            const response = await fetch('http://127.0.0.1:5000/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    full_name: fullName,
                    email: email,
                    username: username,
                    password: password
                })
            });
            const data = await response.json();
            if (response.ok) {
                alert('Registration successful!');
                form.reset();
                window.location.href = 'login.html';
            } else {
                alert(data.message || 'Registration failed');
            }
        } catch (err) {
            alert('Server error. Please try again.');
        }
    });
});
