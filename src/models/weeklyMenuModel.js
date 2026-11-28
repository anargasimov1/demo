import { Schema, model } from "mongoose";

const weeklyMenuSchema = new Schema({
    week: {
        type: String,
        required: true
    },

    menu: [
        {
            day: String,
            name: String,
            meal: String
        }
    ]
});

export default model("WeeklyMenu", weeklyMenuSchema);