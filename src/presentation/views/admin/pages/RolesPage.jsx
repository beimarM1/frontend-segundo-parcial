import { useState, useEffect } from "react";
import axios from "axios";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import { AdminPageBase } from "../components/AdminPageBase";

export const RolesPage = () => {
  const API_URL = import.meta.env.VITE_API_URL;
  const [roles, setRoles] = useState([]);
  const [nuevoRol, setNuevoRol] = useState({ nombre: "", descripcion: "" });
  const token = localStorage.getItem("access");

  useEffect(() => {
    cargarRoles();
  }, []);

  const cargarRoles = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/roles/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRoles(res.data);
    } catch (error) {
      console.error("❌ Error al cargar roles:", error);
    }
  };

  const crearRol = async () => {
    if (!nuevoRol.nombre.trim()) return alert("El nombre es obligatorio");
    try {
      const res = await axios.post(
        `${API_URL}/api/roles/`,
        nuevoRol,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setRoles((prev) => [...prev, res.data]);
      setNuevoRol({ nombre: "", descripcion: "" });
    } catch (error) {
      console.error("❌ Error al crear rol:", error);
    }
  };

  const eliminarRol = async (id) => {
    if (!confirm("¿Seguro que deseas eliminar este rol?")) return;
    try {
      await axios.delete(`${API_URL}/api/roles/${id}/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRoles((prev) => prev.filter((r) => r.id !== id));
    } catch (error) {
      console.error("❌ Error al eliminar rol:", error);
    }
  };

  return (
    <section className="bg-[#0f172a] text-gray-100 p-8 rounded-2xl border border-gray-700 shadow-lg">
      <h1 className="text-3xl font-bold text-accent mb-3">Gestión de Roles</h1>
      <p className="text-gray-400 mb-6">
        Administra los roles del sistema y sus privilegios de acceso.
      </p>

      {/* Formulario de creación */}
      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <input
          type="text"
          placeholder="Nombre del rol"
          value={nuevoRol.nombre}
          onChange={(e) => setNuevoRol({ ...nuevoRol, nombre: e.target.value })}
          className="bg-[#1e293b] text-gray-200 px-3 py-2 rounded-lg border border-gray-700 focus:ring-2 focus:ring-accent flex-1"
        />
      
        <button
          onClick={crearRol}
          className="bg-accent hover:bg-blue-500 text-white px-5 py-2 rounded-lg flex items-center gap-2 text-sm transition"
        >
          <FaPlus /> Crear Rol
        </button>
      </div>

      {/* Tabla de roles */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-[#1e293b] border border-gray-700 rounded-xl">
          <thead>
            <tr className="bg-[#0f172a] text-gray-300 text-left text-sm uppercase tracking-wide">
              <th className="px-6 py-3">#</th>
              <th className="px-6 py-3">Nombre</th>
              <th className="px-6 py-3 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {roles.map((rol, index) => (
              <tr
                key={rol.id}
                className="border-t border-gray-700 hover:bg-[#334155] transition"
              >
                <td className="px-6 py-3 text-sm">{index + 1}</td>
                <td className="px-6 py-3 text-sm font-semibold">{rol.nombre}</td>
          
                <td className="px-6 py-3 text-center">
                  <div className="flex justify-center gap-4 text-lg">
                    <button
                      className="text-yellow-400 hover:text-yellow-300 transition"
                      title="Editar"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => eliminarRol(rol.id)}
                      className="text-red-500 hover:text-red-400 transition"
                      title="Eliminar"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {roles.length === 0 && (
              <tr>
                <td
                  colSpan="5"
                  className="px-6 py-6 text-center text-gray-400 italic"
                >
                  No hay roles registrados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};
