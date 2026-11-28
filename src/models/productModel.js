import mongoose from 'mongoose';
const { Schema } = mongoose;

const producShema = new Schema({
    name: String,
    title:String,
    desc:String,
    composition:String,
    imageUrl:String

});

const productModel = mongoose.model("products", producShema);

export default productModel;
