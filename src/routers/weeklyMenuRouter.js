import { Router } from "express";
import { WeeklyMenuController } from "../controller/weeklyMenuController.js";

const weeklyMenuController = new WeeklyMenuController();

const weeklyMenuRouter = Router();

weeklyMenuRouter.post("/menu", weeklyMenuController.setMenu);



export default weeklyMenuRouter;