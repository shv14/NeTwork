const router = require('express').Router();
const useragent = require('express-useragent');

const { signIn, signOut, signUp } = require('../controllers/users/users.auth.controller');
const { signIn, signOut, signUp } = require('../controllers/users/users.crud.controller');
const { signInsignOutLimiter } = require('../middleware/limiter/limiter.middleware')
const { sendVerificationEmail } = require('../middleware/user/verifyEmail.middleware')

router.post('/signin', signInsignOutLimiter, sendVerificationEmail, useragent.express(), signIn)
router.post('/signup', signUp)
router.post('/signout', useragent.express(), signOut)