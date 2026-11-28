import { MessageService } from "../service/messageService.js";

const messageService = new MessageService();

export class MessageController {

    async saveMessage(req, res) {
        const { name, phone, orderType, company, adress, notes } = req.body;
        const message = await messageService.saveMessage(name, phone, orderType, company, adress, notes);
        res.json(message);

    }

    async getAllMessage(req, res) {
        const messages = await messageService.getAllMessages();
        res.json(messages);
    }

}