import axios from "axios";

// API base URL
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "https://jsonplaceholder.typicode.com";

// Create Axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json"
  },
  timeout: 10000
});

// Fetch users
export const getUsers = async () => {
  const response = await api.get("/users");
  return response.data;
};

// Create user
export const createUser = async (userData) => {
  const response = await api.post("/users", userData);
  return response.data;
};
