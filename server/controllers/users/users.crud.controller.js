const { pool } = require('../../config/database')

const createUserProfile = async (req, res) => {
    try {
        const userId = req.params.id;

        const { display_name, headline, bio, location, industry, avatar_media_id, cover_media_id, public_profile } = req.body;

        if (!display_name || !bio || !location) return res.status(400).json({
            error: "Bad request. Could not get required items."
        })

        const createdProfile = await pool.query(
            'INSERT INTO user_profiles(user_id, display_name, headline, bio, location, industry, avatar_media_id, cover_media_id, public_profile) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [userId, display_name, headline, bio, location, industry, avatar_media_id, cover_media_id, public_profile]
        )

        console.log(JSON.stringify(createdProfile));

        if (createdProfile.affectedRows === 0) {
            return res.status(404).json({
                error: "User profile creation failed."
            });
        }

        return res.status(200).json({
            message: "User profile created successfully.",
        })

    } catch (error) {
        console.log("Error while trying to create user profile ", error.message);
        return res.status(500).json({
            error: "Internal server error. Could not create the user profile."
        })
    }
}

const updateUserProfile = async (req, res) => {
    try {
        const userId = req.params.id;

        const { display_name, headline, bio, location, industry, avatar_media_id, cover_media_id, public_profile } = req.body;

        if (!display_name || !bio || !location) return res.status(400).json({
            error: "Bad request. Could not get required items."
        })

        const updatedUser = await pool.query(
            'UPDATE user_profiles SET display_name =?, headline=?, bio=?, location=?, industry=?, avatar_media_id=?, cover_media_id=?, public_profile=? WHERE user_id = ?',
            [display_name, headline, bio, location, industry, avatar_media_id, cover_media_id, public_profile, userId]
        )

        console.log(JSON.stringify(updatedUser));

        if (updatedUser.affectedRows === 0) {
            return res.status(404).json({
                error: "User profile creation failed."
            });
        }

        return res.status(200).json({
            message: "User profile created successfully.",
        })

    } catch (error) {
        console.log("Error while trying to create user profile ", error.message);
        return res.status(500).json({
            error: "Internal server error. Could not create the user profile."
        })
    }
}

const getUsers = async (req, res) => {
    try {
        const limit = parseInt(req.params.limit, 10) || 10
        const offset = parseInt(req.params.offset, 10) || 10

        const [users] = await pool.query(
            'SELECT id, username, email FROM users LIMIT ? OFFSET ?',
            [limit, offset]
        )

        if (users.length === 0) {
            return res.status(200).json({
                message: "No users found.",
                users: []
            });
        }

        return res.status(200).json({
            message: "Users fetched successfully.",
            users: users
        })

    } catch (error) {
        console.log("Error while trying to get the users ", error.message);
        return res.status(500).json({
            error: "Could not get the users."
        })
    }
}

const getUserById = async (req, res) => {
    try {
        const id = req.params.id
        if (!id) {
            return res.status(400).json({
                error: "Cannot get id from request."
            })
        }

        const [rows] = await pool.query(
            'SELECT id, email, username FROM users WHERE id = ?',
            [id]
        )

        const user = rows[0];
        if (!user) {
            return res.status(404).json({
                message: `No user found with id ${id}`
            });
        }

        return res.status(200).json({
            message: "User successfully found.",
            user: user
        })

    } catch (error) {
        console.log("Error while trying to get the user ", error.message);
        return res.status(500).json({
            error: "Could not get the user."
        })
    }

}

const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({
                error: "Cannot get id from request."
            })
        }

        const [result] = await pool.query(
            'DELETE FROM users WHERE id = ?',
            [id]
        );

        console.log(JSON.stringify(result));

        if (result.affectedRows === 0) {
            return res.status(404).json({
                error: `No user found with id ${id} to delete.`
            });
        }

        return res.status(200).json({
            message: "User deleted successfully."
        })

    } catch (error) {
        console.log("Error while trying to delete the users ", error.message);
        return res.status(500).json({
            error: "Could not delete the user."
        })
    }
}

const blockUser = async (req, res) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({
                error: "Cannot get id from request."
            })
        }

        const [result] = await pool.query(
            'UPDATE users SET is_eligible = false WHERE id = ?',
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
    getUsers,
    getUserById,
    deleteUser,
    blockUser,
    createUserProfile,
    updateUserProfile
}