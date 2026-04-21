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
    console.error("faild to reach the chatbot API:", error.message);
    throw new Error("Failed to reach the chatbot API. Please try again later.");
  }
}
export { askFloraBot };
