const { verifyEmailHTML } = require('../../utils/emailTemplates')
const { USER, CLIENT_URL } = require('../../config/env')
const { pool } = require('../../config/database')
const { sendEmail } = require('../../utils/sendMail')

const sendVerificationEmail = async (req, res, next) => {
    try {
        const { email } = req.body
        if (!email) {
            return res.status(400).json({ error: "Email cannot be found" });
        }

        var verificationCode = Math.floor(10000 + Math.random() * 900000);

        var verificationLink = `${CLIENT_URL}/auth/verify?code=${verificationCode}&email=${email}`;

        const info = await sendEmail(`"NeT Email" <${USER}>`, email, "NeT Email Verification", verifyEmailHTML("user", verificationLink, verificationCode));

        await pool.query(
            'INSERT INTO emails(email, verification_code, message_id, purpose) VALUES (?, ?, ?, ?)',
            [email, verificationCode, info.messageId, "signup"]
        );

        next();

    } catch (error) {
        next(error);
    }
}

const verifyEmail = async (req, res) => {
    try {
        const { code, email } = req.query;

        if (!code || !email) {
            return res.status(400).json({
                error: "Could not find code or email."
            })
        }

        const [isVerified, verification] = await Promise.all([
            pool.query(
                'SELECT is_email_verified FROM users WHERE email = ? AND is_email_verified = 1',
                [email]
            ),
            pool.query(
                'SELECT * FROM emails WHERE email = ? AND verification_code = ?',
                [email, code]
            )
        ])

        if (isVerified[0].length > 0) {
            return res.status(200).json({
                message: "Email already verified."
            });
        }

        if (verification[0].length === 0) {
            return res.status(400).json({
                error: "Invalid code or code is expired."
            });
        }

        await pool.query(
            'UPDATE users SET is_email_verified = true WHERE email = ?',
            [email]
        );

        await pool.query(
            'DELETE FROM emails WHERE email = ? AND verfication_code = ?',
            [email, code]
        );

        return res.status(200).json({
            message: "Email verification successful."
        })
    } catch (error) {
        return res.status(400).json({
            error: "Error encountered while verifying code."
        })
    }
}

module.exports = {
    sendVerificationEmail,
    verifyEmail
}