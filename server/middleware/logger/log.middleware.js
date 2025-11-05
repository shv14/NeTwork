const { pool } = require("../../config/database");
const { getSystemDetails } = require("../../utils/getSystemDetails");

const log = async (req, message, type, level) => {
    try {
        const { ip, country, city, platform, browser, os, device, deviceType } = getSystemDetails(req);

        if (message.length === 0) {
            message = `IP: ${ip} Country: ${country} City: ${city} Platform: ${platform} Browser: ${browser} OS: ${os} Device: ${device} Device Type: ${deviceType}`;
        }

        if (type && level) {
            await pool.query(
                'INSERT INTO logs( id, email, message, type, level ) VALUES (?,?,?,?,?)', [req.user.id, req.email, message, type, level]
            )
        }
    } catch (error) {
        console.log("Error while saving log: ", error)
    }

}

module.exports = { log }