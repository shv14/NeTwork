const { LOG_TYPE, LOG_LEVEL, LOG_MESSAGE } = require("../../constants/log.constants");
const { log } = require("../../middleware/logger/log.middleware");
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken');
const { ACCESS_JWT_SECRET, REFRESH_JWT_SECRET } = require('../../config/env')
const { pool } = require('../../config/database')

const signIn = async (req, res, next) => {

    // await log(
    //     req,
    //     LOG_MESSAGE.SIGN_IN_ATTEMPT,
    //     LOG_TYPE.SIGN_IN,
    //     LOG_LEVEL.INFO
    // );

    try {

        const { email, password } = req.body

        if (!email || !password) {

            // await log(
            //     req,
            //     LOG_MESSAGE.EMAIL_PASSWORD_NOT_FOUND,
            //     LOG_TYPE.SIGN_IN,
            //     LOG_LEVEL.ERROR
            // );

            return res.status(400).json({
                message: "Email or Password not found"
            });
        }

        const [rows] = await pool.query(
            'SELECT * FROM users WHERE email = ?', [email]
        );

        const user = rows[0];
        console.log('user password: ', user.password);

        if (user) {
            isvalidPassword = await bcrypt.compare(password, user.password)
        } else {
            return res.status(400).json({
                message: "Invalid Credentials"
            })
        }

        if (isvalidPassword) {

            const payload = { id: user.id, email: user.email };

            const accessToken = jwt.sign(payload, ACCESS_JWT_SECRET, {
                expiresIn: '6h'
            });

            const refreshToken = jwt.sign(payload, REFRESH_JWT_SECRET, {
                expiresIn: '7d'
            });

            await pool.query(
                'INSERT INTO tokens(user_id, access_token, refresh_token) VALUES (?, ?, ?)',
                [user.id, accessToken, refreshToken]
            )

            // await log(
            //     req,
            //     LOG_MESSAGE.SIGN_IN_SUCCESS,
            //     LOG_TYPE.SIGN_IN,
            //     LOG_LEVEL.INFO
            // );

            return res.status(200).json({
                token: accessToken,
                refreshToken: refreshToken,
                user: {
                    id: user.id,
                    name: user.username,
                    email: user.email
                },
                message: "SignIn Successful"
            });

        } else {

            // await log(
            //     req,
            //     LOG_MESSAGE.INCORRECT_PASSWORD,
            //     LOG_TYPE.SIGN_IN,
            //     LOG_LEVEL.ERROR
            // );

            return res.status(400).json({
                message: "Invalid Credentials"
            })
        }

    } catch (error) {
        next(error)
    }
};

const signOut = async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];

        if (token) {

            await pool.query(
                'DELETE FROM tokens WHERE access_token = ?', [token]
            );

            // await log(
            //     req,
            //     LOG_MESSAGE.LOGOUT_SUCCESS,
            //     LOG_TYPE.LOGOUT,
            //     LOG_LEVEL.INFO
            // );

            return res.status(200).json({
                message: "Logout Successful"
            });

        } else {
            res.status(400).json({
                message: "Token not found"
            });
        }
    } catch (error) {
        next(error)
    }
};

const signUp = async (req, res, next) => {
    try {
        let { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password not found in the request"
            });

        }

        const [existingUser] = await pool.query(
            'SELECT id FROM users WHERE email = ?',
            [email]
        )

        if (existingUser.length > 0) {
            return res.status(409).json({ message: "Email already exists" });
        }

        const trimmedEmail = email.toString().trim()
        const trimmedPassword = password.toString().trim()

        if (email.length !== 0 && password.length !== 0) {
            const salt = await bcrypt.genSalt(10);

            const hashedPassword = await bcrypt.hash(trimmedPassword, salt);

            const [result] = await pool.query(
                'INSERT INTO users(email, password) VALUES (?,?)',
                [trimmedEmail, hashedPassword]
            );

            console.log("result after insertion:", result.toString());

            const [rows] = await pool.query(
                'SELECT id, email FROM users WHERE email = ?',
                [trimmedEmail]
            );

            const user = rows[0];
            console.log("user id after insertion:", user.id);

            const payload = { id: user.id, email: user.email };

            const accessToken = jwt.sign(payload, ACCESS_JWT_SECRET, {
                expiresIn: '6h'
            });

            const refreshToken = jwt.sign(payload, REFRESH_JWT_SECRET, {
                expiresIn: '7d'
            });

            await pool.query(
                'INSERT INTO tokens( user_id, access_token, refresh_token ) VALUES (?, ?, ?)',
                [user.id, accessToken, refreshToken]
            )

            return res.status(200).json({
                message: "Signup Successful",
                token: accessToken,
                refreshToken: refreshToken,
                user: payload
            })
        }

    } catch (error) {
        next(error)
    }
};

const refreshToken = (req, res, next) => {
    try {

    } catch (error) {
        next(error)
    }
};

module.exports = {
    signIn,
    signOut,
    signUp,
    refreshToken
}