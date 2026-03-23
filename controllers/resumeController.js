const multer = require('multer');
const path = require('path');
const Resume = require('../models/resume');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  }
});

// Create resume
const createResume = [
  upload.single('photo'),
  (req, res) => {
    const { name, email, phone, address, education, skills, languages } = req.body;
    const userEmail = req.user.email; // Use authenticated user's email

    // Validation
    if (!name || !email) {
      return res.status(400).json({ error: 'name and email are required' });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    // Parse and validate JSON fields
    let educationData, skillsData, languagesData;
    try {
      educationData = education ? JSON.parse(education) : [];
      skillsData = skills ? JSON.parse(skills) : [];
      languagesData = languages ? JSON.parse(languages) : [];

      // Validate languages structure (array of objects with language and proficiency)
      if (languagesData.length > 0) {
        for (const lang of languagesData) {
          if (!lang.language || !lang.proficiency) {
            return res.status(400).json({ error: 'Each language must have language and proficiency fields' });
          }
        }
      }
    } catch (e) {
      return res.status(400).json({ error: 'Invalid JSON format in education, skills, or languages' });
    }

    const photoPath = req.file ? req.file.path : null;

    const resumeData = {
      userEmail,
      name,
      email,
      phone,
      address,
      education: educationData,
      skills: skillsData,
      languages: languagesData,
      photoPath
    };

    Resume.create(resumeData, (err, result) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to create resume' });
      }
      res.status(201).json({ message: 'Resume created successfully', id: result.id });
    });
  }
];

// Get resumes by user email
const getResumesByUser = (req, res) => {
  const { userEmail } = req.params;

  if (!userEmail) {
    return res.status(400).json({ error: 'userEmail is required' });
  }

  Resume.findByUserEmail(userEmail, (err, resumes) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to fetch resumes' });
    }
    res.json({ resumes });
  });
};

// Get resume by ID
const getResumeById = (req, res) => {
  const { id } = req.params;

  Resume.findById(id, (err, resume) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to fetch resume' });
    }
    if (!resume) {
      return res.status(404).json({ error: 'Resume not found' });
    }
    res.json({ resume });
  });
};

module.exports = {
  createResume,
  getResumesByUser,
  getResumeById
};