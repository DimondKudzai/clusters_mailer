import fetch from 'node-fetch';
import nodemailer from 'nodemailer';

export default async (req, res) => {
    const { subject, body } = req.body;

    try {
        const response = await fetch('https://clustershub.co.zw/usersapiyese');           
        const emails = await response.json();
        const testAdress = "diamondkudzai70@gmail.com";
        const transporter = nodemailer.createTransport({
            host: process.env.MAIL_SERVER,
            port: process.env.MAIL_PORT,
            secure: false,
            auth: {
                user: process.env.MAIL_USERNAME,
                pass: process.env.MAIL_PASSWORD
            }
        });

        for (const email of emails) {
            await transporter.sendMail({
                from: process.env.MAIL_DEFAULT_SENDER,
                to: testAdress, //email.email,
                subject,
                html: body
            });
        }

        res.status(200).json({ message: 'Emails sent successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error sending emails' });
    }
};