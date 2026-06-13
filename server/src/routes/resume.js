const express = require('express');
const {
  getResumes, getResume, createResume, updateResume, deleteResume,
  uploadAndAnalyze, analyzeExisting, downloadPDF, downloadDOCX,
} = require('../controllers/resumeController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();
router.use(protect);

router.get('/', getResumes);
router.post('/', createResume);
router.post('/upload', upload.single('resume'), uploadAndAnalyze);
router.get('/:id', getResume);
router.put('/:id', updateResume);
router.delete('/:id', deleteResume);
router.post('/:id/analyze', analyzeExisting);
router.get('/:id/download/pdf', downloadPDF);
router.get('/:id/download/docx', downloadDOCX);

module.exports = router;
