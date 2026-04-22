import axios from "axios";
import FormData from "form-data";
import apiClient from "../cors/apiClient.js";

async function askFloraBot(userMessage) {
  try {
    const formData = new FormData();
    formData.append("message", userMessage);

    const response = await apiClient.post("", formData, {
      headers: {
        ...formData.getHeaders(),
      },
    });

    return response.data;
  } catch (error) {
    if (error.code === "ECONNABORTED") {
    console.error("AI Service is too slow!");
    return res.status(504).json({ 
      error: "Gateway Timeout", 
      message: "The AI service took too long to respond. Please try again later." 
    });
  }
    console.error("faild to reach the chatbot API:", error.message);
    throw new Error("Failed to reach the chatbot API. Please try again later.");
  }
}
export { askFloraBot };
