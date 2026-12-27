const nodemailer = require("nodemailer");

let transporter;

function getMailerConfig() {
    const email = process.env.NODEMAILER_EMAIL;
    const password = process.env.NODEMAILER_PASS;

    if (!email || !password) {
        throw new Error("NODEMAILER_EMAIL and NODEMAILER_PASS must be set");
    }

    return {
        email,
        // Gmail app passwords are often copied with spaces for readability.
        password: password.replace(/\s/g, "")
    };
}

function getTransporter() {
    if (transporter) return transporter;

    const { email, password } = getMailerConfig();

    transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: email,
            pass: password
        }
    });

    return transporter;
}

async function sendEmail(mailOptions) {
    const { email } = getMailerConfig();
    const info = await getTransporter().sendMail({
        from: `"ComicAura" <${email}>`,
        ...mailOptions
    });

    return info.accepted.length > 0;
}

module.exports = {
    sendEmail
};
