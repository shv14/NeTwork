const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()
const { NeT_HOST, NeT_USER, NeT_PASSWORD, NeT_DATABASE, NeT_PORT, NeT_CONNECTION_LIMIT, NeT_NODE } = require('./env')

let pool;

if (!pool) {
    pool = mysql.createPool({
        host: NeT_HOST,
        user: NeT_USER,
        password: NeT_PASSWORD,
        database: NeT_DATABASE,
        port: NeT_PORT || 3306,
        waitForConnections: true,
        connectionLimit: NeT_CONNECTION_LIMIT || 10,
        queueLimit: 0,
        multipleStatements: false,
        ssl: NeT_NODE == 'production' ? { rejectUnauthorized: true } : null
    });
}

const connectdb = async () => {
    try {
        const connection = await pool.getConnection();
        console.log("Connection Successful");
        connection.release();
    } catch (error) {
        console.log("Error occurred while creating connection: ", error.message);
        process.exit(1);
    }
}

const disconnectdb = async () => {
    try {
        await pool.end();
        console.log("Connection Ended");
    } catch (error) {
        console.log("Error occurred while creating connection: ", error.message);
        process.exit(1);
    }
}

process.on('SIGINT', async () => {
    await disconnectdb();
    process.exit(0);
})

process.on('SIGTERM', async () => {
    await disconnectdb();
    process.exit(0);
})

module.exports = {
    pool,
    connectdb,
    disconnectdb
}
