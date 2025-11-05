const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const { PORT } = require('./config/env');
const { connectdb } = require('./config/database')
const { signIn, signOut, signUp } = require('./controllers/users/users.auth.controller')
const { errorHandler } = require('./middleware/logger/err.middleware')

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(errorHandler)

// Routes
app.post('/sign-up', signUp)
app.post('/sign-in', signIn)

app.listen(PORT, async () => {
    await connectdb();
    console.log("Server running on port: ", PORT)

    require('./Jobs/tokens.jobs')
})
