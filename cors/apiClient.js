import axios from "axios";
import axiosRetry from "axios-retry";

const apiClient = axios.create({
  baseURL: process.env.CHATBOT_API_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosRetry(apiClient, {
  retries: 3,
  retryDelay: axiosRetry.exponentialDelay,
  retryCondition: (error) => {
    const isNetwork=
      axiosRetry.isNetworkError(error) ;

    const isServerError =
      error.response &&
      (error.response.status >= 500 || error.response.status === 429);

    return isNetwork || isServerError;
  },
});

export default apiClient;
