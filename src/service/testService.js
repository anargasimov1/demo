import testModel from "../models/testModel.js";
import productModel from "../models/productModel.js";


export class TestService {


    async testing(name, title, desc, composition, imageUrl) {

        await productModel.create({ name, title, desc, composition, imageUrl });


    }

    async getting() {
        return await productModel.find();
    }

}
