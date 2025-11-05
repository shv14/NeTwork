const { pool } = require('../../config/database')
const { USER, CLIENT_URL } = require('../../config/env')
const { verifyLoginHTML } = require('../../utils/emailTemplates')
const { sendEmail } = require('../../utils/sendMail')
const { devicefingerprint } = require('../../utils/deviceFingerprint')

const sendLoginVerificationMail = async (req, res) => {
    try {
        // get email and context data
        const { email } = req.user
        const { contextData } = req.contextData

        // get context id
        const id = contextData.id
        
        // check if email or context data is missing or not
        if (!email || !contextData) {
            return res.status(400).json({
                error: "Email or system details cannot be found."
            });
        }

        // create a block link passing id and email in the query
        var blockLink = `${CLIENT_URL}/auth/block-device?id=${id}&email=${email}`;
        
        // create a verification link passing id and email in the query
        var verificationLink = `${CLIENT_URL}/auth/verify-login?id=${id}&email=${email}`;
        
        // send mail using sendMail function from the utils 
        const info = await sendEmail(`"NeT Email" <${USER}>`, email, "NeT Login Email Verification", verifyLoginHTML("user", verificationLink, blockLink, contextData));

        // insert the sent mail into emails table and pass the id to verification code
        await pool.query(
            'INSERT INTO emails(email, verification_code, message_id, purpose) VALUES (?, ?, ?, ?)',
            [email, id, info.messageId, "login"]
        )

        // return the response with status Unauthorized(401) - access blocked verify device
        return res.status(401).json({
            message: "Access blocked due to suspicious activity. Verification email was sent to your email address."
        })

    } catch (error) {

        // catch error and send back as response
        console.log("Could not send email. There could be an issue with the provided credentials or the email service. ", error.message)
        return res.status(400).json({
            error: "Error encountered while sending mail."
        })
    }
}

const verifyLogin = async (req, res) => {
    try {
        // get the id and email from the query
        const { id, email } = req.query;

        // check if the id or email is missing, return if yes
        if (!id || !email) {
            return res.status(400).json({
                error: "Could not find id or email."
            })
        }

        // check if suspicious table contains this id and email 
        const [rows] = await pool.query("SELECT * FROM suspicious_logins WHERE id = ? AND email = ?", [id, email]);

        const suspiciousLogin = rows[0];

        // return if the suspicious table does not have any record with mail or id
        if (suspiciousLogin.length === 0) {
            return res.status(400).json({
                error: "Invalid verification link."
            })
        }

        // update if device as trusted because the user clicked the link to trust it
        await pool.query("UPDATE suspicious_logins SET status = trusted WHERE id = ?", [id]);

        // create a device fingerprint using crypto 
        const device_fingerprint = devicefingerprint(suspiciousLogin)

        // insert the context in contexts table to keep trusted device record and set trusted to true
        await pool.query("INSERT INTO contexts (user_id, email, device, ip, location, country, city, browser, device_type, device_fingerprint, is_trusted) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
            [suspiciousLogin.user_id, suspiciousLogin.email, suspiciousLogin.device, suspiciousLogin.ip, suspiciousLogin.location, suspiciousLogin.country, suspiciousLogin.city, suspiciousLogin.browser, suspiciousLogin.device_type, device_fingerprint, 1]
        );

        // return the successful status
        return res.status(200).json({
            message: "Email verification successful."
        })

    } catch (error) {
        // return if any error encountered 
        console.log("Error occurred while verifying login. ", error.message)
        return res.status(400).json({
            error: "Error encountered while verifying code."
        })
    }
}

const blockLogin = async (req, res) => {
    try {
        
        // get the id and email from the query
        const { id, email } = req.query

        // check if there exists any suspicious logins with this id and email
        const [rows] = await pool.query(
            "SELECT * FROM suspicious_logins WHERE id = ? AND email = ?",
            [id, email]
        )

        const suspiciousLogin = rows[0];

        // return if no row found in suspicious table as invalid link
        if (suspiciousLogin.length === 0) {
            return res.status(400).json({
                error: "Invalid verification link."
            })
        }

        // set the device status as blocked as the user clicked the blocked link
        await pool.query(
            "UPDATE suspicious_logins SET status = blocked WHERE id = ? AND email = ?",
            [id, email]
        );

        // return as successful blocking
        return res.status(200).json({
            message: "Login blocked."
        })

    } catch (error) {
        // return if any error is encountered
        console.log("Error encountered while blocking during login. ", error.message)
        return res.status(500).json({
            error: "Error while tring to block suspicious device during login."
        })
    }
}

module.exports = {
    sendLoginVerificationMail,
    verifyLogin,
    blockLogin
}