import { WeeklyMenuServise } from "../service/weeklyMenuService.js";

const weeklyMenuService = new WeeklyMenuServise();



export class WeeklyMenuController {

    async setMenu(req, res) {

        const { week, menu } = req.body;

        await weeklyMenuService.setNewMwnu(week, menu);

        res.status(201).send("ok.");

    }

}