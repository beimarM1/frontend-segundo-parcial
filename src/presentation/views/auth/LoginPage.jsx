import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
export const LoginPage = () => {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const API_URL = import.meta.env.VITE_API_URL;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // 🔹 Petición al backend Django (usa 'username' y 'password')
      const res = await axios.post(`${API_URL}/api/login/`, {
        username: form.username,
        password: form.password,
      });

      const { access, refresh, user } = res.data;

      // 🔹 Guardar tokens y usuario en localStorage
      localStorage.setItem("access", access);
      localStorage.setItem("refresh", refresh);
      localStorage.setItem("user", JSON.stringify(user));

      // 🔹 Redirección según rol
      if (user.rol.id === 1 || user.rol.id === 2) {
        navigate("/admin");
      } else if (user.rol.id === 3) {
        navigate("/");
      } else {
        setError("Rol desconocido, contacta al administrador.");
      }
    } catch (err) {
      console.error(err);
      setError("Credenciales incorrectas o servidor no disponible.");
    }
  };

  return (
    <section className="min-h-screen bg-primary flex items-center justify-center text-textMain">
      <div className="bg-secondary p-10 rounded-2xl shadow-soft w-full max-w-md">
        <h1 className="text-3xl font-bold text-accent mb-6 text-center">
          Iniciar Sesión
        </h1>

        {error && (
          <p className="bg-red-500/20 text-red-400 text-sm p-2 mb-4 rounded text-center">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-textMuted mb-1">Nombre de usuario</label>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-md bg-primary border border-gray-700 text-textMain focus:ring-2 focus:ring-accent outline-none"
            />
          </div>

          <div>
            <label className="block text-textMuted mb-1">Contraseña</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-md bg-primary border border-gray-700 text-textMain focus:ring-2 focus:ring-accent outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-accent hover:bg-blue-500 text-white py-2 rounded-md font-semibold transition-all"
          >
            Entrar
          </button>
        </form>

        <p className="text-center text-sm text-textMuted mt-5">
          ¿No tienes cuenta?{" "}
          <Link to="/register" className="text-accent hover:underline">
            Crear cuenta
          </Link>
        </p>
      </div>
    </section>
  );
};
