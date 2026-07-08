const express = require('express');
const mongoose = require('mongoose');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const cors = require('cors');

const app = express();

// Global Middleware Config 
app.use(cors());
app.use(express.json());

// Serves the client directory static assets cleanly
app.use(express.static(path.join(__dirname, '../client')));

// Ensure target upload repository exists safely
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}
app.use('/uploads', express.static(uploadDir));

// Connect to Local Database Engine
mongoose.connect('mongodb://localhost:27017/ai_career_mentor')
    .then(() => console.log('✅ MongoDB Engine online and active'))
    .catch(err => console.error('❌ MongoDB Engine Failure:', err));

/* ==========================================
   MONGOOSE DATA MODELS
   ========================================== */
const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }
});
const User = mongoose.model('User', UserSchema);

const ResumeSchema = new mongoose.Schema({
    userId: { type: String, default: "guest_user" },
    originalName: String,
    filename: String,
    filePath: String,
    uploadDate: { type: Date, default: Date.now }
});
const Resume = mongoose.model('Resume', ResumeSchema);

/* ==========================================
   MULTER FILE STORAGE ENGINE CONFIG
   ========================================== */
const storage = multer.diskStorage({
    destination: (req, file, cb) => { cb(null, uploadDir); },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

const fileFilter = (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (['.pdf', '.doc', '.docx'].includes(ext)) {
        cb(null, true);
    } else {
        cb(new Error('Invalid extension file array submission.'), false);
    }
};
const upload = multer({ storage, fileFilter, limits: { fileSize: 5 * 1024 * 1024 } });

/* ==========================================
   API ENDPOINTS & ROUTING RULES
   ========================================== */

// 1. User Registration Endpoint
app.post('/api/auth/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const missing = await User.findOne({ email });
        if (missing) return res.status(400).json({ message: 'User configuration profile already exists.' });

        const newUser = new User({ name, email, password });
        await newUser.save();
        res.status(201).json({ token: 'mock-jwt-token-string', name: newUser.name });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. User Login Endpoint
app.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email, password });
        if (!user) return res.status(400).json({ message: 'Invalid active credentials matched.' });

        res.status(200).json({ token: 'mock-jwt-token-string', name: user.name });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 3. Resume Upload Pipeline Endpoint
app.post('/api/resumes/upload', upload.single('resume'), async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ error: 'No payload file detected.' });

        const newResume = new Resume({
            userId: req.body.userId || "guest_user",
            originalName: req.file.originalname,
            filename: req.file.filename,
            filePath: `/uploads/${req.file.filename}`
        });
        await newResume.save();
        res.status(200).json({ message: '🚀 Saved securely in storage array!', file: newResume });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Start Server Core Engine
const PORT = 5001;
app.listen(PORT, () => console.log(`🚀 System Engine serving on: http://localhost:${PORT}`));