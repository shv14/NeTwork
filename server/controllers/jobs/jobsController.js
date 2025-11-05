const Job = require('../models/Job');

// Create Job
exports.createJob = async (req, res) => {
    const { title, company, location, type, link, description, deadline } = req.body;

    try {
        const job = new Job({
            title,
            company,
            location,
            type,
            link,
            description,
            deadline,
            impressions: 0,
            applications: 0,
        });
        await job.save();
        res.status(201).json(job);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error creating job' });
    }
};

// Get All Jobs
exports.getJobs = async (req, res) => {
    try {
        const jobs = await Job.find().sort({ createdAt: -1 });
        res.json(jobs);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error fetching jobs' });
    }
};

// Update Job
exports.updateJob = async (req, res) => {
    const { id } = req.params;
    const updates = req.body;

    try {
        const job = await Job.findByIdAndUpdate(id, updates, { new: true });
        if (!job) return res.status(404).json({ error: 'Job not found' });

        res.json(job);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error updating job' });
    }
};

// Delete Job
exports.deleteJob = async (req, res) => {
    const { id } = req.params;

    try {
        const job = await Job.findByIdAndDelete(id);
        if (!job) return res.status(404).json({ error: 'Job not found' });

        res.json({ message: 'Job deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error deleting job' });
    }
};