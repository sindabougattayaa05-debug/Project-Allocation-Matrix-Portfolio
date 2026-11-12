
const express = require('express');
const router = express.Router();

const {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob
} = require('./job.controller');

const { validateJob } = require('./job.validation');

// CREATE
router.post('/', validateJob, createJob);

// READ ALL
router.get('/', getAllJobs);

// READ ONE
router.get('/:id', getJobById);

// UPDATE
router.put('/:id', validateJob, updateJob);

// DELETE
router.delete('/:id', deleteJob);

module.exports = router;