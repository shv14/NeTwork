const dotenv = require('dotenv');

dotenv.config({ path: `.env.${process.env.NODE_ENV || 'development'}.local` });

module.exports = {
  PORT: process.env.PORT,
  NODE_ENV: process.env.NODE_ENV,
  ACCESS_JWT_SECRET: process.env.ACCESS_JWT_SECRET,
  REFRESH_JWT_SECRET: process.env.REFRESH_JWT_SECRET,
  NeT_HOST: process.env.NeT_HOST,
  NeT_USER: process.env.NeT_USER,
  NeT_PASSWORD: process.env.NeT_PASSWORD,
  NeT_DATABASE: process.env.NeT_DATABASE,
  NeT_PORT: process.env.NeT_PORT,
  NeT_CONNECTION_LIMIT: process.env.NeT_CONNECTION_LIMIT,
  NeT_NODE: process.env.NeT_NODE,
  CRYPTO_KEY: process.env.CRYPTO_KEY,
  CLIENT_URL: process.env.CLIENT_URL,
  EMAIL_SERVICE: process.env.EMAIL_SERVICE,
  USER: process.env.USER,
  PASS: process.env.PASS
};
