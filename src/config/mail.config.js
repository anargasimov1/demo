import nodemailer from "nodemailer";
import dotenv from 'dotenv';
dotenv.config();

const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
        user: "anar.gasimov.89@gmail.com",
        pass: "lnqf qjqq piqp ynrc",
    },
});

export default transporter;