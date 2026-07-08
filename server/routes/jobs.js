// server/routes/jobs.js
const express = require('express');
const router = express.Router();
const { getMatchedJobs } = require('../controllers/jobController');
const { protect } = require('../middleware/authMiddleware');

router.get('/matched', protect, getMatchedJobs);
module.exports = router;