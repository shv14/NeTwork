const { pool } = require('../../config/database')

const createJob = async (req, res) => {
    try {
        const limit = parseInt(req.params.limit, 10) || 10
        const offset = parseInt(req.params.offset, 10) || 10

        const [jobs] = await pool.query(
            'SELECT * FROM jobs LIMIT ? OFFSET ?',
            [limit, offset]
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

const getJobs = async (req, res) => {
    try {
        const limit = parseInt(req.params.limit, 10) || 10
        const offset = parseInt(req.params.offset, 10) || 10

        const [jobs] = await pool.query(
            'SELECT * FROM jobs LIMIT ? OFFSET ?',
            [limit, offset]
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
    getJobs,
    getJobById,
    deletejob,
    updateJob,
    disableJobs,
}