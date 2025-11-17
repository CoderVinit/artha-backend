const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { protect, authorize } = require('../middleware/auth');
const {
  getAllJobs,
  getJob,
  createJob,
  updateJob,
  deleteJob,
  getMyJobs
} = require('../controllers/jobController');

// Get all jobs
router.get('/', getAllJobs);

// Get employer's jobs (must be before /:id to avoid route conflict)
router.get('/employer/my-jobs', [protect, authorize('employer', 'admin')], getMyJobs);

// Get single job
router.get('/:id', getJob);

// Create job
router.post('/', [
  protect,
  authorize('employer', 'admin'),
  body('title').trim().notEmpty().withMessage('Job title is required'),
  body('company').trim().notEmpty().withMessage('Company name is required'),
  body('description').trim().notEmpty().withMessage('Job description is required'),
  body('location').trim().notEmpty().withMessage('Location is required'),
  body('experienceLevel').notEmpty().withMessage('Experience level is required'),
  body('jobType').notEmpty().withMessage('Job type is required')
], createJob);

// Update job
router.put('/:id', [protect, authorize('employer', 'admin')], updateJob);

// Delete job
router.delete('/:id', [protect, authorize('employer', 'admin')], deleteJob);

module.exports = router;
