import { askFloraBot } from "../services/call_chatbot.js";


export const chatController = async (req, res) => {
  try {
    const message = req.body.message;

    if (!message) {
      return res
        .status(400)
        .json({ success: false, message: "Message is required." });
    }

    const botData = await askFloraBot(message);
    if (!botData || !botData.bot_response) {
      return res.status(500).json({
        success: false,
        message: "Failed to get a valid response from the chatbot.",
      });
    }
    res.status(200).json({
      success: true,
      data: botData.bot_response,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};
