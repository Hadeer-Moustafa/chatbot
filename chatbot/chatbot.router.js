import express from "express";
import { chatController } from "./chatbot.controller.js";
const chatRouter = express.Router();

chatRouter.post("/", chatController);
export default chatRouter;
