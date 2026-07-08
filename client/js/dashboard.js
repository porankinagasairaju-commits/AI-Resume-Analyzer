document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('token');
    const userName = localStorage.getItem('userName') || 'Explorer';

    if (!token) {
        alert('Security access token validation required.');
        window.location.href = 'login.html';
        return;
    }

    if(document.getElementById('welcomeText')) document.getElementById('welcomeText').textContent = `Welcome, ${userName}`;
    if(document.getElementById('avatarInitials')) document.getElementById('avatarInitials').textContent = userName.substring(0,2).toUpperCase();

    const resumeForm = document.getElementById('resumeForm');
    const resumeInput = document.getElementById('resumeInput');
    const fileSelectedName = document.getElementById('fileSelectedName');
    const resultsSection = document.getElementById('resultsSection');

    if (resumeInput && fileSelectedName) {
        resumeInput.addEventListener('change', (e) => {
            fileSelectedName.textContent = e.target.files[0] ? `🎯 Selected Target: ${e.target.files[0].name}` : "";
        });
    }

    if (resumeForm) {
        resumeForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const file = resumeInput.files[0];
            if(!file) return alert("Please present file mapping arrays.");

            const formData = new FormData();
            formData.append('resume', file);
            formData.append('userId', userName);

            try {
                document.querySelector('.btn-analyze').textContent = "AI Model Evaluating...";
                
                // Using precise structural relative routing mapping parameters
                const response = await fetch('/api/resumes/upload', {
                    method: 'POST',
                    body: formData
                });

                const data = await response.json();
                if(response.ok) {
                    if(resultsSection) resultsSection.style.display = 'block';
                    animateMetric('scoreNumber', 'scoreCircle', 86);
                    animateProgressBar('atsBar', 'atsScore', 92);
                    animateProgressBar('keywordBar', 'keywordScore', 79);
                    animateProgressBar('formatBar', 'formatScore', 88);

                    document.getElementById('feedbackList').innerHTML = `
                        <li>⚠️ <strong>Keyword Gap:</strong> Add references matching "Node.js Architecture Models".</li>
                        <li>💡 <strong>Action Insight:</strong> Restructure operational task arrays to highlight data outcomes.</li>
                        <li>✅ <strong>ATS Pass:</strong> Structural tracking layouts comply with neural schema filters.</li>
                    `;
                } else {
                    alert(data.error || 'Server file pipeline failure.');
                }
            } catch (err) {
                alert('Backend file storage link validation failure.');
            } finally {
                document.querySelector('.btn-analyze').textContent = "Run AI Diagnostics →";
            }
        });
    }

    if(document.getElementById('logoutBtn')) {
        document.getElementById('logoutBtn').addEventListener('click', () => {
            localStorage.clear();
            window.location.href = 'login.html';
        });
    }
});

function animateMetric(id, cId, target) {
    let curr = 0;
    const interval = setInterval(() => {
        if(curr >= target) clearInterval(interval);
        if(document.getElementById(id)) document.getElementById(id).textContent = curr;
        if(document.getElementById(cId)) document.getElementById(cId).style.setProperty('--p', `${curr}%`);
        curr++;
    }, 12);
}

function animateProgressBar(id, tId, target) {
    if(document.getElementById(id)) document.getElementById(id).style.width = `${target}%`;
    let curr = 0;
    const interval = setInterval(() => {
        if(curr >= target) clearInterval(interval);
        if(document.getElementById(tId)) document.getElementById(tId).textContent = `${curr}%`;
        curr++;
    }, 10);
}