import messageModel from "../models/messageModel.js";
import transporter from "../config/mail.config.js";

export class MessageService {

    async saveMessage(name, phone, orderType, company, adress, notes) {

        const message = await messageModel.create({ name, phone, orderType, company, adress, notes });
        try {
            await transporter.sendMail({
                from: "anar.gasimov.89@gmail.com", // sender address
                to: "anar.gasimov.2580@gmail.com", // list of recipients
                subject: "Sifariş", // subject line
                text: "Sayt üzrərindən müraciət", // plain text body
                html: `<b>${message}</b>`, // HTML body
            });
        } catch (err) {
            console.error("Error while sending mail:", err);
        }
        return message;
    }

    async getAllMessages() {
        return await messageModel.find();
    }
}