import { TestService } from "../service/testService.js";
import dotenv from "dotenv";
dotenv.config();
const url = process.env.URL;


const testService = new TestService();

export class TestController {



    async testing(req, res) {

        const { name, title, desc, composition } = req.body;
        const fileName = url + req.file.filename;
        await testService.testing(name, title, desc, composition, fileName);
        res.send("ok.")

    }

    async get(req, res) {
        const data = await testService.getting();
        res.send(data);
    }

}