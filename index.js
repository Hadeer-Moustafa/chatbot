import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import chatRouter from "./chatbot/chatbot.router.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());

app.use(express.json());

app.use("/api/chatbot", chatRouter);

app.use((req, res) => {
  res.status(404).json({ success: false, message: "Endpoint not found." });
});
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
