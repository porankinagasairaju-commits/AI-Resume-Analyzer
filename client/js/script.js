function switchPreview(track) {
    // Remove active state classes from all control tabs
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    
    // Add active target pointer highlight to clicked button
    event.target.classList.add('active');

    const scoreCircle = document.querySelector('.mini-circle');
    const previewText = document.getElementById('previewText');

    // Dynamically change text content maps based on click routing
    if (track === 'tech') {
        scoreCircle.textContent = "88%";
        scoreCircle.style.borderColor = "#00f2fe";
        previewText.innerHTML = `✨ Identified strong technical matrix foundations in JavaScript and AWS Systems. Recommended modification: Swap out 3 passive project summaries with data-backed engineering achievements to push past the 90% optimization boundary.`;
    } else if (track === 'data') {
        scoreCircle.textContent = "74%";
        scoreCircle.style.borderColor = "#7c4dff";
        previewText.innerHTML = `⚠️ Critical Keyword Deficit detected! Your profile layout is missing vital language patterns: "Python Ecosystems", "Pandas pipelines", and "SQL aggregation techniques". Rectify to capture recruiter attention parameters.`;
    } else if (track === 'marketing') {
        scoreCircle.textContent = "91%";
        scoreCircle.style.borderColor = "#10b981";
        previewText.innerHTML = `✅ Excellent Formatting Structural Matrix! Growth metrics align with direct ROI generation metrics (e.g. "Boosted organic click tracking indexes by 44%"). Safe for standard automated job matching engines.`;
    }
}