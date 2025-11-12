import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";

export const ListarMarcasPage = () => {
  const navigate = useNavigate();
  const [marcas, setMarcas] = useState([]);
  const [loading, setLoading] = useState(true);
  const API_URL = import.meta.env.VITE_API_URL;

  // 🔹 Cargar marcas desde el backend
  useEffect(() => {
    const fetchMarcas = async () => {
      try {
        const token = localStorage.getItem("access");

        const res = await axios.get(`${API_URL}/api/marcas/`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        // ✅ Manejar paginación si existe
        const data = Array.isArray(res.data)
          ? res.data
          : res.data.results || [];

        setMarcas(data);
      } catch (error) {
        console.error("❌ Error al cargar marcas:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMarcas();
  }, []);

  // 🗑️ Eliminar marca
  const handleDelete = async (id) => {
    const confirmDelete = confirm("¿Seguro que deseas eliminar esta marca?");
    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("access");
      await axios.delete(`${API_URL}/api/marcas/${id}/`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      // 🔁 Actualiza la lista local
      setMarcas((prev) => prev.filter((m) => m.id !== id));
      alert("✅ Marca eliminada correctamente");
    } catch (error) {
      console.error("❌ Error al eliminar marca:", error);
      alert("Error al eliminar la marca");
    }
  };

  // ✏️ Editar marca
  const handleEdit = (id) => {
    navigate(`/admin/productos/editar-marca/${id}`);
  };

  if (loading) {
    return (
      <section className="p-10 text-center text-gray-400">
        Cargando marcas...
      </section>
    );
  }

  return (
    <section className="bg-[#0f172a] text-gray-100 p-8 rounded-2xl border border-gray-700 shadow-lg">
      <div className="flex flex-col md:flex-row justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-accent mb-4 md:mb-0">Marcas</h1>
        <button
          onClick={() => navigate("/admin/productos/registrar-marca")}
          className="flex items-center gap-2 bg-accent hover:bg-blue-500 text-white px-5 py-2 rounded-md transition"
        >
          <FaPlus /> Crear nueva marca
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-[#1e293b] border border-gray-700 rounded-xl">
          <thead>
            <tr className="bg-[#0f172a] text-gray-300 text-left text-sm uppercase tracking-wide">
              <th className="px-6 py-3">#</th>
              <th className="px-6 py-3">Marca</th>
              <th className="px-6 py-3 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {marcas.length > 0 ? (
              marcas.map((m, index) => (
                <tr
                  key={m.id}
                  className="border-t border-gray-700 hover:bg-[#334155] transition"
                >
                  <td className="px-6 py-3">{index + 1}</td>
                  <td className="px-6 py-3 font-semibold">{m.nombre}</td>
                  <td className="px-6 py-3 text-center flex justify-center gap-3">
                    <button
                      onClick={() => handleEdit(m.id)}
                      className="text-yellow-400 hover:text-yellow-300 transition"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => handleDelete(m.id)}
                      className="text-red-500 hover:text-red-400 transition"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="3"
                  className="text-center text-gray-400 py-6 italic"
                >
                  No hay marcas registradas.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};
