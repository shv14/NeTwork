const jwt = require("jsonwebtoken");
const { pool } = require("../../config/database");

const adminAuth = async (req, res, next) => {
    try {
        const token = req.headers.Authorization.split(" ")[1];

        const payload = jwt.verify(token, process.env.ACCESS_JWT_SECRET);

        const admin = await pool.query(
            'SELECT id FROM admin WHERE email = ?', [payload.email]
        );

        if (admin) {
            next();
        } else {
            return res.status(401).json({ message: 'Unauthorized' });
        }
    } catch (error) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
}

module.exports = adminAuth;