import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export const RegisterPage = () => {
  const API_URL = import.meta.env.VITE_API_URL;

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (form.password !== form.confirmPassword) {
      setMessage("❌ Las contraseñas no coinciden.");
      return;
    }

    try {
      // Enviar también rol_id = 3 al backend
      const payload = {
        username: form.username,
        email: form.email,
        password: form.password,
        rol_id: 3, // 🔹 Rol "Cliente"
      };

      const response = await axios.post(
        `${API_URL}/api/users/register/`,
        payload
      );

      if (response.status === 201 || response.status === 200) {
        setMessage("✅ Registro exitoso. Ahora puedes iniciar sesión.");
        setForm({ username: "", email: "", password: "", confirmPassword: "" });
      }
    } catch (error) {
      if (error.response && error.response.data) {
        const backendMsg = JSON.stringify(error.response.data);
        setMessage(`❌ Error del servidor: ${backendMsg}`);
      } else {
        setMessage("❌ Error al registrar usuario.");
      }
      console.error(error);
    }
  };

  return (
    <section className="min-h-screen bg-primary flex items-center justify-center text-textMain">
      <div className="bg-secondary p-10 rounded-2xl shadow-soft w-full max-w-md">
        <h1 className="text-3xl font-bold text-accent mb-6 text-center">
          Crear Cuenta
        </h1>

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
            <label className="block text-textMuted mb-1">Correo electrónico</label>
            <input
              type="email"
              name="email"
              value={form.email}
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

          <div>
            <label className="block text-textMuted mb-1">Confirmar contraseña</label>
            <input
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-md bg-primary border border-gray-700 text-textMain focus:ring-2 focus:ring-accent outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-accent hover:bg-blue-500 text-white py-2 rounded-md font-semibold transition-all"
          >
            Registrarse
          </button>

          {message && (
            <p className="text-center text-sm mt-3 text-highlight">{message}</p>
          )}
        </form>

        <p className="text-center text-sm text-textMuted mt-5">
          ¿Ya tienes una cuenta?{" "}
          <Link to="/login" className="text-accent hover:underline">
            Iniciar sesión
          </Link>
        </p>
      </div>
    </section>
  );
};
