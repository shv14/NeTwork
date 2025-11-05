const { pool } = require('../../config/database')
const { VALID_EMPLOYMENT_TYPES, VALID_SENIORITIES, VALID_REMOTE_OPTIONS } = require('../../constants/job.constants')
import { v4 as uuidv4 } from 'uuid';

const createJob = async (req, res) => {
    try {
        const poster_id = req.user.poster_id;

        const { company_id, title, role, description, description_json, employment_type, seniority, city, country, remote_option, salary_min, salary_max, currency, status, closed_at } = req.body;

        if (!poster_id || !company_id || !title || !role) return res.status(400).json({
            error: "Bad request. Could not get required items."
        })

        if (!VALID_EMPLOYMENT_TYPES.includes(employment_type) ||
            !VALID_SENIORITIES.includes(seniority) ||
            !VALID_REMOTE_OPTIONS.includes(remote_option)) {
            return res.status(400).json({
                error: "Invalid value for employment type, seniority, or remote option"
            });
        }

        const search_vector = `${title} ${role} ${description || ''}`;
        const jobId = uuidv4()

        const insertedJob = await pool.query(
            'INSERT INTO jobs(id, company_id, poster_id, title, description, description_json, employment_type, seniority, city, country, search_vector, remote_option, salary_min, salary_max, currency, status, closed_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [jobId, company_id, poster_id, title, description, description_json, employment_type, seniority, city, country, search_vector, remote_option, salary_min, salary_max, currency, status, closed_at]
        )

        console.log(JSON.stringify(insertedJob));

        if (insertedJob.affectedRows === 0) {
            return res.status(404).json({
                error: `Job insertion failed.`
            });
        }

        return res.status(200).json({
            message: "Job created successfully.",
            id: jobId
        })

    } catch (error) {
        console.log("Error while creating job: ", error.message);
        if (connection) {
            connection.rollback();
        }
        return res.status(500).json({
            error: "Internal server error. Could not create the jobs."
        })
    }
}

const getJobs = async (req, res) => {
    try {
        const limit = parseInt(req.params.limit, 10) || 10
        const offset = parseInt(req.params.offset, 10) || 10

        if (limit < 1 || limit > 50) return res.status(400).json({
            error: "Limit must be between 1 and 50."
        });

        if (offset < 0) return res.status(400).json({
            error: "Offset cannot be negative."
        });

        const [jobs] = await pool.query(
            'SELECT * FROM jobs WHERE status IN (?) LIMIT ? OFFSET ? ',
            [['open', 'closed'], limit, offset]
        )

        if (jobs.length === 0) {
            return res.status(200).json({
                message: "No jobs found.",
                jobs: []
            });
        }

        return res.status(200).json({
            message: "Jobs fetched successfully.",
            jobs: jobs
        })

    } catch (error) {
        console.log("Error while trying to get the jobs ", error.message);
        return res.status(500).json({
            error: "Could not get the jobs."
        })
    }
}

const getJobById = async (req, res) => {
    try {
        const id = req.params.id
        if (!id) {
            return res.status(400).json({
                error: "Cannot get id from request."
            })
        }

        const [rows] = await pool.query(
            'SELECT * FROM jobs WHERE id = ?',
            [id]
        )

        const job = rows[0];
        if (!job) {
            return res.status(404).json({
                message: `No job found with id ${id}`
            });
        }

        return res.status(200).json({
            message: "job successfully found.",
            user: job
        })

    } catch (error) {
        console.log("Error while trying to get the job ", error.message);
        return res.status(500).json({
            error: "Could not get the job."
        })
    }

}

const deletejob = async (req, res) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({
                error: "Cannot get id from request."
            })
        }

        const [result] = await pool.query(
            'DELETE FROM jobs WHERE id = ?',
            [id]
        );

        console.log(JSON.stringify(result));

        if (result.affectedRows === 0) {
            return res.status(404).json({
                error: `No job found with id ${id} to delete.`
            });
        }

        return res.status(200).json({
            message: "Job deleted successfully."
        })

    } catch (error) {
        console.log("Error while trying to delete the job ", error.message);
        return res.status(500).json({
            error: "Could not delete the job."
        })
    }
}

const updateJob = async (req, res) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({
                error: "Cannot get id from request."
            })
        }

        const [result] = await pool.query(
            'UPDATE jobs SET is_eligible = false WHERE id = ?',
            [id]
        );

        console.log(JSON.stringify(result));

        if (result.affectedRows === 0) {
            return res.status(404).json({
                error: `No user found with id ${id} to block.`
            });
        }

        return res.status(200).json({
            message: "User eligibility blocked successfully."
        })

    } catch (error) {
        console.log("Error while trying to delete the users ", error.message);
        return res.status(500).json({
            error: "Could not delete the user."
        })
    }
}

module.exports = {
    createJob,
    getJobs,
    getJobById,
    deletejob,
    updateJob,
    disableJobs,
}