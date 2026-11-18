
const express = require('express');
const router = express.Router();

const {
  createJob,
  getAllJobs,
  getMyJobs,
  getJobById,
  updateJob,
  deleteJob
} = require('./job.controller');

const { validateJob } = require('./job.validation');

// CREATE
router.post('/', validateJob, createJob);

// READ ALL
router.get('/', getAllJobs);

// GET JOBS OF ONE CLIENT
router.get('/my/:userId', getMyJobs);

// READ ONE
router.get('/:id', getJobById);

// UPDATE
router.put('/:id', validateJob, updateJob);

// DELETE
router.delete('/:id', deleteJob);

module.exports = router;