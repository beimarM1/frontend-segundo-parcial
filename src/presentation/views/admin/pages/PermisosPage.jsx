import { useEffect, useState } from "react";
import axios from "axios";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";

export const PermisosPage = () => {
  const API_URL = import.meta.env.VITE_API_URL;
  const [permisos, setPermisos] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("access");

  // 🔹 Cargar permisos al montar
  useEffect(() => {
    const fetchPermisos = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/permisos/`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = Array.isArray(res.data)
          ? res.data
          : res.data.results || [];

        setPermisos(data);
      } catch (error) {
        console.error("❌ Error al cargar permisos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPermisos();
  }, []);

  // 🗑️ Eliminar permiso
  const handleDelete = async (id) => {
    if (!confirm("¿Seguro que deseas eliminar este permiso?")) return;
    try {
      await axios.delete(`${API_URL}/api/permisos/${id}/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPermisos((prev) => prev.filter((p) => p.id !== id));
    } catch (error) {
      console.error("❌ Error al eliminar permiso:", error);
      alert("No se pudo eliminar el permiso.");
    }
  };

  // ✏️ Editar permiso
  const handleEdit = (id) => {
    alert(`🔧 Editar permiso con ID: ${id}`);
  };

  // ➕ Crear permiso
  const handleCreate = async () => {
    const nombre = prompt("Ingrese el nombre del nuevo permiso:");
    if (!nombre) return;
    try {
      const res = await axios.post(
        `${API_URL}/api/permisos/`,
        { nombre },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setPermisos((prev) => [...prev, res.data]);
    } catch (error) {
      console.error("❌ Error al crear permiso:", error);
      alert("No se pudo crear el permiso.");
    }
  };

  return (
    <section className="bg-[#0f172a] text-gray-100 p-8 rounded-2xl border border-gray-700 shadow-lg">
      <h1 className="text-3xl font-bold text-accent mb-3">Gestión de Permisos</h1>
      <p className="text-gray-400 mb-6">
        Controla los accesos y privilegios asignados a los diferentes usuarios del sistema.
      </p>

      {/* 🔹 Botón crear */}
      <div className="flex justify-end mb-6">
        <button
          onClick={handleCreate}
          className="bg-accent hover:bg-blue-500 text-white px-5 py-2 rounded-lg flex items-center gap-2 text-sm transition"
        >
          <FaPlus /> Nuevo Permiso
        </button>
      </div>

      {/* 🔹 Tabla de permisos */}
      {loading ? (
        <p className="text-gray-400 text-center py-6">Cargando permisos...</p>
      ) : permisos.length === 0 ? (
        <p className="text-gray-400 text-center py-6 italic">
          No hay permisos registrados.
        </p>
      ) : (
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
              {permisos.map((permiso, index) => (
                <tr
                  key={permiso.id}
                  className="border-t border-gray-700 hover:bg-[#334155] transition"
                >
                  <td className="px-6 py-3 text-sm">{index + 1}</td>
                  <td className="px-6 py-3 text-sm font-semibold">{permiso.nombre}</td>
                  <td className="px-6 py-3 text-center">
                    <div className="flex justify-center gap-4 text-lg">
                      <button
                        onClick={() => handleEdit(permiso.id)}
                        className="text-yellow-400 hover:text-yellow-300 transition"
                        title="Editar"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => handleDelete(permiso.id)}
                        className="text-red-500 hover:text-red-400 transition"
                        title="Eliminar"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};
