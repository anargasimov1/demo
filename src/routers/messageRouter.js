import { Router } from "express";
import { MessageController } from "../controller/messageController.js";

const messageController = new MessageController();

const messageRouter = Router();

messageRouter.get("/message", messageController.getAllMessage);
messageRouter.post("/message", messageController.saveMessage);

export default messageRouter;