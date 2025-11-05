const { pool } = require('../../config/database')
const { getSystemDetails } = require('../../utils/getSystemDetails');
const { devicefingerprint } = require('../../utils/deviceFingerprint');
const { types } = require('../../constants/types.constants')

const isTrutedDevice = (currentContextdata, userContextData) => {
    return Object.keys(userContextData).every((key) => userContextData[key] === currentContextdata[key])
}

const isSuspiciousContextChanged = (oldContextdata, newContextData) => {
    return Object.keys(oldContextdata).some((key) => oldContextdata[key] !== newContextData[key])
}

const isOldDataMatched = (oldSuspiciousContextData, userContextData) => {
    return Object.keys(oldSuspiciousContextData).every((key) => oldSuspiciousContextData[key] === userContextData[key])
}

const getOldSuspiciousContextData = async (user_id, currentContext) => {
    try {
        const [oldData] = await pool.query(
            'SELECT * FROM suspicious_logins WHERE user_id = ? AND device_fingerprint = ?',
            [user_id, currentContext.device_fingerprint]
        )
        return oldData[0];
    } catch (error) {
        console.log("Error while getting old context data ", error.message);
    }
}

const addNewSuspiciousLogin = async (user_id, existingUser, currentContext) => {
    try {
        const device_fingerprint = devicefingerprint(currentContext);

        await pool.query(
            'INSERT INTO suspicious_logins(user_id, email, device, ip, location, country, city, browser, device_type, device_fingerprint) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [user_id, existingUser.email, currentContext.device, currentContext.ip, currentContext.location, currentContext.city, currentContext.browser, currentContext.device_type, device_fingerprint]
        );

        return;

    } catch (error) {
        console.log("Error while getting old context data ", error.message);
    }
}

const verifyContextData = async (req, existingUser) => {
    try {
        // get the id from existing user so that user specific data can be searched 
        const { id } = existingUser;

        // get user context from contexts table to check that if the context is same or changed
        const [userContext] = await pool.query(
            'SELECT * FROM contexts WHERE user_id = ?',
            [id]
        )

        const userContextDataRes = userContext[0]

        if (userContextDataRes) {
            return types.NO_CONTEXT_DATA;
        }

        const userContextData = {
            ip: userContextDataRes.ip,
            country: userContextDataRes.country,
            city: userContextDataRes.city,
            location: userContextDataRes.location,
            browser: userContextDataRes.browser,
            platform: userContextDataRes.platform,
            os: userContextDataRes.os,
            device: userContextDataRes.device,
            deviceType: userContextDataRes.deviceType,
        };

        // get the current context data from req using getSystemDetails function
        const currentContextData = getSystemDetails(req);

        // check if all the key[value] is same for current and already saved context, if yes then its a match 
        if (isTrutedDevice(currentContextData, userContextData)) {
            return types.MATCH;
        }

        // if they are different then get the old suspicious data similar to this
        const oldSuspiciousContextData = await getOldSuspiciousContextData(id, currentContextData);

        // check if the old suspicious data's status is blocked or trusted and return accordingly
        if (oldSuspiciousContextData) {
            if (oldSuspiciousContextData.status === 'blocked') return types.BLOCKED;
            if (oldSuspiciousContextData.status === 'trusted') return types.MATCH;
        }

        var newSuspiciousData = {};

        // check if the current context data has been changed with the one that was in the suspicious table and had status as 'pending'
        if (oldSuspiciousContextData && isSuspiciousContextChanged(oldSuspiciousContextData, currentContextData)) {
            await addNewSuspiciousLogin(id, existingUser, currentContextData);

            newSuspiciousData = currentContextData;

            const device_fingerprint = devicefingerprint(currentContextData)

            await pool.query(
                'UPDATE suspicious_logins SET unverified_attempts = unverified_attempts + 1 WHERE id = ? AND device_fingerprint = ?',
                [id, device_fingerprint]
            )
            if (oldSuspiciousContextData.unverified_attempts + 1 >= 3) {
                await pool.query(
                    'UPDATE suspicious_logins SET staus = blocked WHERE id = ? AND device_fingerprint = ?',
                    [id, device_fingerprint]
                )
                return types.BLOCKED;
            }
            return types.SUSPICIOUS;
        } else if (oldSuspiciousContextData && isOldDataMatched(oldSuspiciousContextData, currentContextData)) {
            return types.MATCH;
        }

        return newSuspiciousData;

    } catch (error) {
        console.log("Error while getting old context data ", error.message);
        return types.ERROR;
    }
}

const addContextData = async (req, res) => {
    try {
        const currentContextData = getSystemDetails(req);

        // create a device fingerprint using crypto 
        const device_fingerprint = devicefingerprint(currentContextData)

        // insert the context in contexts table to keep trusted device record and set trusted to true
        await pool.query("INSERT INTO contexts (user_id, email, device, ip, location, country, city, browser, device_type, device_fingerprint, is_trusted) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
            [currentContextData.user_id, currentContextData.email, currentContextData.device, currentContextData.ip, currentContextData.location, currentContextData.country, currentContextData.city, currentContextData.browser, currentContextData.deviceType, device_fingerprint, 1]
        );

    } catch (error) {
        next(error)
    }
}

const getAuthContextData = async (req, res) => {
    try {
        const [rows] = await pool.query(
            'SELECT * FROM contexts WHERE user_id = ?',
            [req.user.id]
        )

        const result = rows[0];
        if (!result) {
            return res.status(404).json({
                error: "No context found."
            })
        }

        const userContextData = {
            ip: result.ip,
            country: result.country,
            city: result.city,
            location: result.location,
            browser: result.browser,
            platform: result.platform,
            os: result.os,
            device: result.device,
            deviceType: result.deviceType,
        };

        return res.status(200).json(userContextData)
    } catch (error) {
        res.status(500).json({
            message: "Internal server error",
        });
    }
}

const getTrustedAuthContextData = async (req, res) => {
    try {
        const [rows] = await pool.query(
            'SELECT * FROM contexts WHERE user_id = ? AND is_trusted = 1',
            [req.user.id]
        )

        const trustedAuthContextData = rows.map((result) => {
            return {
                id: result.id,
                ip: result.ip,
                country: result.country,
                location: result.location,
                city: result.city,
                browser: result.browser,
                platform: result.platform,
                os: result.os,
                device: result.device,
                deviceType: result.deviceType,
            };
        });


        return res.status(200).json({ trustedAuthContextData });

    } catch (error) {
        res.status(500).json({
            message: "Internal server error",
        });
    }
}

const getBlockedAuthContextData = async (req, res) => {
    try {
        const [rows] = await pool.query(
            'SELECT * FROM contexts WHERE user_id = ? AND is_trusted = 0',
            [req.user.id]
        )

        const blockContextAuthData = rows.map((result) => {
            return {
                id: result.id,
                ip: result.ip,
                country: result.country,
                city: result.city,
                location: result.location,
                browser: result.browser,
                platform: result.platform,
                os: result.os,
                device: result.device,
                deviceType: result.deviceType,
            };
        });

        return res.status(200).json({ blockContextAuthData });

    } catch (error) {
        res.status(500).json({
            message: "Internal server error",
        });
    }
}

const getUserPreferences = async (req, res) => {
    try {
        const [rows] = await pool.query(
            'SELECT * FROM preferences WHERE user_id = ?',
            [req.user.id]
        )

        const userPreferences = rows[0];

        if (!userPreferences) {
            return res.status(404).json({
                error: "User preferences not found."
            })
        }

        return res.status(200).json({ userPreferences })
    } catch (error) {
        res.status(500).json({
            message: "Internal server error",
        });
    }
}

const deleteContextAuthData = async (req, res) => {
    try {
        const [rows] = await pool.query(
            'DELETE FROM suspicious_logins WHERE id = ?',
            [req.params.contextId]
        )

        const deleted = rows[0];

        if (deleted.affectedRows == 0) {
            return res.status(404).json({
                error: `No context with ${req.params.contextId} found.`
            })
        }

        return res.status(200).json({
            message: `No. of rows deleted: ${req.params.contextId}`
        })

    } catch (error) {
        res.status(500).json({
            message: "Internal server error",
        });
    }
}

const blockContextAuthData = async (req, res) => {
    try {
        const [rows] = await pool.query(
            'UPDATE suspicious_logins SET status = ? WHERE id = ?',
            ['blocked', req.params.contextId]
        )

        const updated = rows[0];

        if (updated.affectedRows == 0) {
            return res.status(404).json({
                error: `No context with ${req.params.contextId} found.`
            })
        }

        return res.status(200).json({
            message: `No. of context blocked: ${req.params.contextId}`
        })

    } catch (error) {
        res.status(500).json({
            message: "Internal server error",
        });
    }
}

const unblockContextAuthData = async (req, res) => {
    try {
        const [rows] = await pool.query(
            'UPDATE suspicious_logins SET status = ? WHERE id = ?',
            ['trusted', req.params.contextId]
        )

        const updated = rows[0];

        if (updated.affectedRows == 0) {
            return res.status(404).json({
                error: `No context with ${req.params.contextId} found.`
            })
        }

        return res.status(200).json({
            message: `No. of context trusted: ${req.params.contextId}`
        })

    } catch (error) {
        res.status(500).json({
            message: "Internal server error",
        });
    }
}

module.exports = {
    verifyContextData,
    addContextData,
    getAuthContextData,
    getUserPreferences,
    getTrustedAuthContextData,
    getBlockedAuthContextData,
    deleteContextAuthData,
    blockContextAuthData,
    unblockContextAuthData,
    types,
};