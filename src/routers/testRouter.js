import { Router } from "express";
import { TestController } from "../controller/testController.js";

const testController = new TestController();

const testRouter = Router();

testRouter.get("/test", testController.get)
testRouter.post("/products", testController.testing)

export default testRouter;