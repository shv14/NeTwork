const jwt = require('jsonwebtoken')
const { pool } = require('../../config/database')

const userAuth = async (req, res, next) => {
    try {
        const token = req.headers.authorization.split(" ")[1];

        const payload = jwt.verify(token, process.env.ACCESS_JWT_SECRET);

        const [user] = await pool.query(
            'SELECT id FROM users WHERE id = ?', [payload.id]
        );

        if (user) {
            next();
        } else {
            return res.status(401).json({ message: 'Unauthorized' });
        }
    } catch (error) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
}

module.exports = userAuth;