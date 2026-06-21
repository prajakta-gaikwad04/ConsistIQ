import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8081"
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  console.log("TOKEN =", token);
  console.log("URL =", config.url);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default API;