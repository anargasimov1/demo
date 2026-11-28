import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();
import testRouter from './src/routers/testRouter.js';
import messageRouter from './src/routers/messageRouter.js';
import transporter from './src/config/mail.config.js';
import upload from "./src/config/multer.config.js";
import weeklyMenuRouter from './src/routers/weeklyMenuRouter.js';

const app = express();

app.use("/uploads", express.static("public"));
app.use(express.json());
app.use(cors({
    origin: "*"
}));

app.listen(process.env.PORT || 4000, () => console.log(`server running in port ${process.env.PORT}`));

app.use("/api", upload.single("file"), testRouter);
app.use("/api", messageRouter);
app.use("/api", weeklyMenuRouter);
app.use((req, res) => res.status(404).json({
    status: "fail",
    message: "router not found"
}));

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch((error) => console.error('Error connecting to MongoDB:', error));

try {
    await transporter.verify();
    console.log("SMTP verification successful!");
} catch (error) {
    console.error("SMTP verification failed:");
    console.error("Message:", error.message);
}