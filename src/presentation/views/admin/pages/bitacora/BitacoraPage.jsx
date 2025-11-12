import { useEffect, useState } from "react";
import axios from "axios";
import { FaTrash } from "react-icons/fa";

export const BitacoraPage = () => {
  const [registros, setRegistros] = useState([]);
  const [loading, setLoading] = useState(true);
const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchBitacora = async () => {
      try {
        const token = localStorage.getItem("access"); // JWT
        const res = await axios.get(`${API_URL}/api/bitacora/`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        // ✅ Aseguramos que sea lista
        if (Array.isArray(res.data)) {
          setRegistros(res.data);
        } else {
          console.error("Respuesta inesperada:", res.data);
          setRegistros([]);
        }
      } catch (error) {
        console.error("❌ Error al obtener la bitácora:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBitacora();
  }, []);

  const handleDelete = async (id) => {
    const confirmar = confirm("¿Seguro que deseas eliminar este registro?");
    if (!confirmar) return;

    try {
      const token = localStorage.getItem("access");
      await axios.delete(`${API_URL}/api/bitacora/${id}/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRegistros((prev) => prev.filter((r) => r.id !== id));
    } catch (error) {
      console.error("❌ Error al eliminar registro:", error);
    }
  };

  if (loading) {
    return <p className="text-gray-400">Cargando bitácora...</p>;
  }

  return (
    <section className="bg-[#0f172a] text-gray-100 p-8 rounded-2xl border border-gray-700 shadow-lg">
      <div className="flex flex-col md:flex-row justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-accent mb-4 md:mb-0">
          Bitácora del Sistema
        </h1>
        <p className="text-gray-400 text-sm">
          Registra todas las acciones realizadas en el sistema.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-[#1e293b] border border-gray-700 rounded-xl">
          <thead>
            <tr className="bg-[#0f172a] text-gray-300 text-left text-sm uppercase tracking-wide">
              <th className="px-6 py-3">#</th>
              <th className="px-6 py-3">Usuario</th>
              <th className="px-6 py-3">Acción</th>
              <th className="px-6 py-3">Fecha</th>
              <th className="px-6 py-3">IP</th>
              <th className="px-6 py-3 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {registros.length > 0 ? (
              registros.map((r, index) => (
                <tr
                  key={r.id}
                  className="border-t border-gray-700 hover:bg-[#334155] transition"
                >
                  <td className="px-6 py-3 text-sm">{index + 1}</td>
                  <td className="px-6 py-3 text-sm font-semibold">
                    {r.usuario|| "—"}
                  </td>
                  <td className="px-6 py-3 text-sm">{r.accion}</td>
                  <td className="px-6 py-3 text-sm">
                    {new Date(r.fecha_hora).toLocaleString()}
                  </td>
                  <td className="px-6 py-3 text-sm">{r.ip}</td>
                  <td className="px-6 py-3 text-center">
                    <button
                      onClick={() => handleDelete(r.id)}
                      className="text-red-500 hover:text-red-400 transition"
                      title="Eliminar registro"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="6"
                  className="text-center py-6 text-gray-500 italic"
                >
                  No hay registros en la bitácora.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};
