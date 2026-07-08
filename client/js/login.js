document.addEventListener('DOMContentLoaded', () => {
    const authForm = document.getElementById('authForm');
    const formTitle = document.getElementById('formTitle');
    const nameGroup = document.getElementById('nameGroup');
    const nameInput = document.getElementById('name');
    const submitBtn = document.getElementById('submitBtn');
    const toggleText = document.getElementById('toggleText');

    let currentMode = 'login'; 

    document.body.addEventListener('click', function(e) {
        if(e.target && e.target.id === 'switchModeBtn') {
            e.preventDefault();
            if (currentMode === 'login') {
                currentMode = 'register';
                formTitle.textContent = 'Create Profile';
                submitBtn.textContent = 'Register Account';
                nameGroup.style.display = 'block';
                nameInput.setAttribute('required', 'true');
                toggleText.innerHTML = `Already active? <a href="#" id="switchModeBtn">Login</a>`;
            } else {
                currentMode = 'login';
                formTitle.textContent = 'Login';
                submitBtn.textContent = 'Login';
                nameGroup.style.display = 'none';
                nameInput.removeAttribute('required');
                toggleText.innerHTML = `Need a profile? <a href="#" id="switchModeBtn">Register here</a>`;
            }
        }
    });

    authForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        const targetEndpoint = currentMode === 'login' ? '/api/auth/login' : '/api/auth/register';
        const requestBody = { email, password };
        if (currentMode === 'register') requestBody.name = nameInput.value;

        try {
            // Using precise base URL pathing definition parameters
            const response = await fetch(`http://localhost:5001${targetEndpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(requestBody)
            });

            const data = await response.json();
            if (response.ok) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('userName', data.name || email.split('@')[0]);
                window.location.href = 'dashboard.html';
            } else {
                alert(data.message || 'System Authentication rejection.');
            }
        } catch (error) {
            alert('Cannot match backend connection gateway.');
        }
    });
});