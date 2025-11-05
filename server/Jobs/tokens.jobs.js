const cron = require('node-cron');
const { pool } = require('../config/database');

const deleteExpiredTokens = async () => {
    try {
        const [result] = await pool.query(
            'DELETE FROM tokens WHERE expires_at < NOW()'
        );
        console.log(`[CRON] Deleted ${result.affectedRows} expired tokens.`);
    } catch (error) {
        console.error('[CRON] Error deleting expired tokens:', error.message);
    }
};

// Schedule the cron job to run every hour
cron.schedule('0 * * * *', deleteExpiredTokens);
