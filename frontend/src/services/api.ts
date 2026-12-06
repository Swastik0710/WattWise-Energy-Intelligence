
import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api",
});

// Dashboard
export const getDashboardData = async () => {
  const response = await API.get("/dashboard");
  return response.data;
};

// Backend health
export const getHealthStatus = async () => {
  const response = await API.get("/health");
  return response.data;
};

// Energy prediction
export const predictConsumption = async (data: {
  previous_hour: number;
  previous_day: number;
  rolling_mean_24: number;
  hour: number;
  day: number;
  month: number;
}) => {
  const response = await API.post("/predict", data);
  return response.data;
};

// Complete analytics data
export const getAnalyticsData = async () => {
  const response = await API.get("/analytics");
  return response.data;
};

export default API;
