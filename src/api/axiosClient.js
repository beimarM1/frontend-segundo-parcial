import axios from "axios";

const api = axios.create({
  baseURL: `${API_URL}/api/`,
});

export default api;
