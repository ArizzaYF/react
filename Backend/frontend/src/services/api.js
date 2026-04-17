import axios from "axios";

const api = axios.create({
  baseURL: "https://super-spork-vx75w6677572wgr4-3000.app.github.dev",
  withCredentials: true
});

export default api;
