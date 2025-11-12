import { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export const UsuariosRegistrarPage = () => {
  const API_URL = import.meta.env.VITE_API_URL;

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    rol_id: "",
    is_active: true,
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };
  /*
const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const token = localStorage.getItem("access"); // 👈 Obtén el token del login

    const res = await axios.post(
      `${API_URL}/api/users/registrar/`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`, // 👈 Añade el token
        },
      }
    );

    Swal.fire("✅ Éxito", res.data.mensaje, "success");
    setFormData({
      nombre: "",
      email: "",
      contraseña: "",
      rol: "Cliente",
      estado: true,
    });
  } catch (err) {
    console.error("❌ Error al registrar:", err);
    Swal.fire(
      "Error",
      err.response?.data?.error || "No se pudo registrar el usuario",
      "error"
    );
  }
};


*/
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("access"); // 👈 Obtén el token del login
      const res = await axios.post(
        `${API_URL}/api/usuarios/`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`, // 👈 Añade el token
            "Content-Type": "application/json",
          },
        }
      );
      Swal.fire("✅ Éxito", res.data.mensaje, "success");
      setFormData({
        username: "",
        email: "",
        password: "",
        rol_id: "",
        estado: true,
      });
    } catch (err) {
      console.error("❌ Error al registrar:", err);
      Swal.fire(
        "Error",
        err.response?.data?.error || "No se pudo registrar el usuario",
        "error"
      );
    }
  };

  return (
    <section className="bg-[#0f172a] text-gray-100 p-8 rounded-2xl border border-gray-700 shadow-lg">
      <h1 className="text-3xl font-bold text-accent mb-3">Registrar Usuario</h1>
      <p className="text-gray-400 mb-6">
        Completa el formulario para registrar un nuevo usuario en el sistema.
      </p>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#1e293b] border border-gray-700 rounded-xl p-6"
      >
        {/* Username */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Nombre de usuario
          </label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
            className="w-full p-2 rounded-md bg-[#0f172a] border border-gray-600 text-gray-100 focus:ring-2 focus:ring-accent"
            placeholder="Ej. juanperez"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Correo electrónico
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full p-2 rounded-md bg-[#0f172a] border border-gray-600 text-gray-100 focus:ring-2 focus:ring-accent"
            placeholder="Ej. juan@email.com"
          />
        </div>
        {/* Password */}
        <div className="relative">
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Contraseña
          </label>
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full p-2 pr-10 rounded-md bg-[#0f172a] border border-gray-600 text-gray-100 focus:ring-2 focus:ring-accent"
            placeholder="********"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-[38px] text-gray-400 hover:text-accent"
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>

        {/* Rol */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Rol del usuario
          </label>
          <select
            name="rol_id"
            value={formData.rol_id}
            onChange={handleChange}
            className="w-full p-2 rounded-md bg-[#0f172a] border border-gray-600 text-gray-100 focus:ring-2 focus:ring-accent"
          >
            <option value="">Selecciona un rol</option>
            <option value={1}>Administrador</option>
            <option value={2}>Tecnico</option>
            <option value={3}>Cliente</option>
          </select>
        </div>

        {/* Estado */}
        <div className="flex items-center gap-3 mt-6">
          <input
            type="checkbox"
            name="is_active"
            checked={formData.is_active}
            onChange={handleChange}
            className="w-5 h-5 accent-accent cursor-pointer"
          />
          <label className="text-sm font-medium text-gray-300">
            Usuario activo
          </label>
        </div>

        {/* Botón guardar */}
        <div className="md:col-span-2 flex justify-end mt-6">
          <button
            type="submit"
            className="bg-accent hover:bg-blue-500 text-white px-6 py-2 rounded-md transition"
          >
            Guardar usuario
          </button>
        </div>
      </form>
    </section>
  );
};
