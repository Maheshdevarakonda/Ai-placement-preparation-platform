const express = require('express');
const {
  getStats, getUsers, updateUser, deleteUser, getAllResumes, addCompanyQuestion, exportData,
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();
router.use(protect, authorize('admin'));

router.get('/stats', getStats);
router.get('/users', getUsers);
router.put('/users/:id', updateUser);
router.delete('/users/:id', deleteUser);
router.get('/resumes', getAllResumes);
router.post('/companies/:slug/questions', addCompanyQuestion);
router.get('/export', exportData);

module.exports = router;
