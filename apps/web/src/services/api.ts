import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5001/SEU_PROJETO/us-central1/api", // Atualize com seu ID do projeto
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
