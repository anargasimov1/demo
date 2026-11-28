import mongoose from 'mongoose';
const { Schema } = mongoose;

const docsSchema = new Schema({
    title: String,
    description: String,
    number: String,
    date: String,
    image: String

});


const docsModel = mongoose.model("docs", docsSchema);

export default docsModel;