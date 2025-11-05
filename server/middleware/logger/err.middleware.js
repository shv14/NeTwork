const { NODE_ENV } = require("../../config/env");
const { log } = require("./log.middleware");

const errorHandler = async (err, req, res, next) => {
  console.error(err.stack);

  await log(req, err.message, 'API_ERROR', 'error');

  const statusCode = err.statusCode || 500;
  const message =
    process.env.NODE_ENV === 'production'
      ? 'Internal Server Error'
      : err.message;

  res.status(statusCode).json({
    success: false,
    message: message,
  });
};

module.exports = { errorHandler };
