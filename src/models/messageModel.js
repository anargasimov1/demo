import mongoose from 'mongoose';
const { Schema } = mongoose;

const messageSchema = new Schema({
    name: String,
    phone: String,
    orderType: String,
    company: String,
    adress: String,
    notes: String

});

const messageModel = mongoose.model("messages", messageSchema);

export default messageModel;