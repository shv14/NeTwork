const express = require('express');
const { createJob, getJobs, updateJob, deleteJob } = require('../controllers/jobController');
const { validateRole } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/jobs', validateRole(['Teacher', 'Alumni']), createJob);
router.get('/jobs', validateRole(['Teacher', 'Alumni']), getJobs);
router.put('/jobs/:id', validateRole(['Teacher', 'Alumni']), updateJob);
router.delete('/jobs/:id', validateRole(['Teacher', 'Alumni']), deleteJob);

module.exports = router;
