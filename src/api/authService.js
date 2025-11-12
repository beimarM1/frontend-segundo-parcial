import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api/token/";

export const loginUser = async (username, password) => {
  try {
    const res = await axios.post(API_URL, { username, password });
    const { access, refresh, user } = res.data;

    // Guarda los tokens en el localStorage
    localStorage.setItem("access", access);
    localStorage.setItem("refresh", refresh);
    localStorage.setItem("user", JSON.stringify(user));

    return { success: true, user };
  } catch (err) {
    console.error("Error al iniciar sesión: - authService.js:17", err);
    return { success: false, message: "Credenciales incorrectas" };
  }
};
