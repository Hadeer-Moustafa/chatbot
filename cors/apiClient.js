import axios from "axios";
import axiosRetry from "axios-retry";

const apiClient = axios.create({
  baseURL: process.env.CHATBOT_API_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosRetry(apiClient, {
  retries: 3,
  retryDelay: axiosRetry.exponentialDelay,
  retryCondition: (error) => {
    const isNetworkOrTimeoutError =
      axiosRetry.isNetworkError(error) || error.code === "ECONNABORTED";

    const isServerError =
      error.response &&
      (error.response.status >= 500 || error.response.status === 429);

    return isNetworkOrTimeoutError || isServerError;
  },
});

export default apiClient;
