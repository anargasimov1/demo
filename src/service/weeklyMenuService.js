import weeklyMenuModel from "../models/weeklyMenuModel.js";

export class WeeklyMenuServise {


    async setNewMwnu(week, menu) {
        await weeklyMenuModel.create({ week, menu });

    }

}