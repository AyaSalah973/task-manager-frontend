import axios from "axios";
export const api = axios.create({
  baseURL: "http://localhost:5000/api",
  withCredentials: true,
});
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.response?.data || error.message);
    if (error.response?.status === 401) {
      setTimeout(() => {
        window.location.href = '/login';
      }, 100);
    }
    
    return Promise.reject(error);
  }
);
