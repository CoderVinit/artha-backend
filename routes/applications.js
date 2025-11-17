const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { protect, authorize } = require('../middleware/auth');
const {
  createApplication,
  getMyApplications,
  getJobApplications,
  updateApplicationStatus,
  getApplication
} = require('../controllers/applicationController');

// Submit application
router.post('/', [
  protect,
  authorize('jobseeker'),
  body('job').notEmpty().withMessage('Job ID is required'),
  body('coverLetter').trim().notEmpty().withMessage('Cover letter is required')
], createApplication);

// Get user's applications
router.get('/my-applications', [protect, authorize('jobseeker')], getMyApplications);

// Get applications for a job
router.get('/job/:jobId', [protect, authorize('employer', 'admin')], getJobApplications);

// Update application status
router.put('/:id/status', [protect, authorize('employer', 'admin')], updateApplicationStatus);

// Get single application
router.get('/:id', protect, getApplication);

module.exports = router;
