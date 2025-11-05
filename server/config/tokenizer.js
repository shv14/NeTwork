require('dotenv').config()
const passport = require('passport')
const { pool } = require('./database')
const { ExtractJwt } = require('passport-jwt')
const JwtStrategy = require('passport-jwt').Strategy
const jwt = require('jsonwebtoken')

const options = {}
options.jwtFromRequest = ExtractJwt.fromAuthHeaderAsBearerToken();
options.secretOrKey = process.env.ACCESS_JWT_SECRET;

passport.use(
    new JwtStrategy(options, async function (jwt_payload, done) {
        try {
            const [users] = await pool.query(
                'SELECT id, email FROM users WHERE email = ?',
                [jwt_payload.email]
            )

            if (users.length === 0) return done(null, false);
            const user = users[0];

            const [refreshToken] = await pool.query(
                'SELECT refresh_token FROM tokens WHERE user_id = ?',
                [user.id]
            )

            if (refreshToken.length !== 0) {
                const refresh_token = refreshToken[0];
                const refreshPayload = jwt.verify(refresh_token, process.env.REFRESH_JWT_SECRET)
                if (refreshPayload.email != jwt_payload.email) {
                    return done(null, false);
                }

                const tokenExpiration = new Date(jwt_payload.exp * 1000);
                const now = new Date();
                const timeDifference = tokenExpiration.getTime() - now.getTime();

                if (timeDifference > 0 && timeDifference < 30 * 60 * 1000) {
                    const newPayload = { id: refreshPayload.user_id, email: refreshPayload.email }

                    const newToken = jwt.sign(newPayload, process.env.ACCESS_JWT_SECRET, { expiresIn: '6h' })

                    await pool.query('UPDATE tokens SET access_token = ? WHERE user_id = ?', [newToken, refreshPayload.user_id])

                    return done(null, { user, newToken })

                }

                return done(null, { user });

            } else {
                return done(null, false);
            }

        } catch (error) {
            console.log("JWT authentication error");
            return done(error, false);
        }
    })
)

