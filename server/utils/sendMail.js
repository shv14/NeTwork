const nodemailer = require('nodemailer')
const { EMAIL_SERVICE, USER, PASS } = require('../config/env')

const sendEmail = async (from, to, subject, html) => {
    const transporter = nodemailer.createTransport({
        service: EMAIL_SERVICE,
        auth: {
            user: USER,
            pass: PASS,
        },
    });

    // send mail using transported you created and add the email html template 
    const info = await transporter.sendMail({
        from: from,
        to: to,
        subject: subject,
        html: html,
    });

    return info;
}

module.exports = { sendEmail };