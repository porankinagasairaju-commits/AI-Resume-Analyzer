// @desc    Get AI Matched Jobs
// @route   GET /api/jobs/matched
exports.getMatchedJobs = async (req, res) => {
    try {
        // Mock data structure matching a typical job aggregation layout
        const matchedJobs = [
            { id: 1, title: 'Junior Full Stack Engineer', company: 'TechAI Corp', matchPercentage: 92, location: 'Remote' },
            { id: 2, title: 'Node.js Backend Developer', company: 'DataStream Inc', matchPercentage: 85, location: 'New York, NY' }
        ];
        
        res.status(200).json(matchedJobs);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving matches', error: error.message });
    }
};