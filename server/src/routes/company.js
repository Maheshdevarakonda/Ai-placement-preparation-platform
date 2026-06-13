const express = require('express');
const { getCompanies, getCompany, getQuestions, getExperiences } = require('../controllers/companyController');

const router = express.Router();

router.get('/', getCompanies);
router.get('/:slug', getCompany);
router.get('/:slug/questions', getQuestions);
router.get('/:slug/experiences', getExperiences);

module.exports = router;
