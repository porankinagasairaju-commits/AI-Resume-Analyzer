const Resume = require('../models/Resume');

// @desc    Upload and Analyze Resume
// @route   POST /api/resume/upload
exports.uploadResume = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'Please upload a file' });
        }

        // Mock AI evaluation placeholder
        // In your production build, you will pass req.file.path to your AI service here.
        const aiScore = Math.floor(Math.random() * 40) + 60; // Mock score between 60-100
        const feedback = [
            "Strong technical summary section.",
            "Action verbs in your experience block could be stronger.",
            "Consider adding more metrics-driven achievements."
        ];

        const newResume = await Resume.create({
            user: req.user._id,
            filePath: req.file.path,
            aiScore,
            feedback,
            extractedKeywords: ['JavaScript', 'Node.js', 'React']
        });

        res.status(201).json(newResume);
    } catch (error) {
        res.status(500).json({ message: 'Server upload error', error: error.message });
    }
};