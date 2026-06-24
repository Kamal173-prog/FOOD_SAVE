import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:9990/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;