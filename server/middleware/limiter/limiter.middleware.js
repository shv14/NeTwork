const rateLimit = require('express-rate-limit');
const message = 'You have hit maximum number of requests.';

const createLimit = (windowMs, maxRequests, message) => {
    return rateLimit({
        windowMs: windowMs,
        limit: maxRequests,
        message: message
    });
}

const signInsignOutLimiter = createLimit(60 * 60 * 1000, 3000, message);
const postLimiter = createLimit(60 * 60 * 1000, 3000, message);
const jobLimiter = createLimit(60 * 60 * 1000, 3000, message);
const likesLimiter = createLimit(60 * 60 * 1000, 3000, message);
const commentsLimiter = createLimit(60 * 60 * 1000, 3000, message);
const repostLimiter = createLimit(60 * 60 * 1000, 3000, message);
const logLimiter = createLimit(60 * 60 * 1000, 3000, message);
const configLimiter = createLimit(60 * 60 * 1000, 3000, message);

module.exports = {
    signInsignOutLimiter,
    postLimiter,
    jobLimiter,
    likesLimiter,
    commentsLimiter,
    repostLimiter,
    logLimiter,
    configLimiter
};