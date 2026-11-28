import mongoose from 'mongoose';
const { Schema } = mongoose;

const testSchema = new Schema({
    title: String,
    author: String,
    message: String
});


const testModel = mongoose.model("test", testSchema);

export default testModel;