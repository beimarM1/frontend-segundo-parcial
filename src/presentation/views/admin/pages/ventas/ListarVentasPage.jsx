import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FaEye, FaEdit } from "react-icons/fa";
import Swal from "sweetalert2";

export const ListarVentasPage = () => {
  const navigate = useNavigate();
  const [ventas, setVentas] = useState([]);
  const [loading, setLoading] = useState(true);
  const API_URL = import.meta.env.VITE_API_URL;

  // 🔹 Cargar ventas desde el backend
  useEffect(() => {
    const fetchVentas = async () => {
      try {
        const token = localStorage.getItem("access");
        const res = await axios.get(`${API_URL}/api/ventas/`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = Array.isArray(res.data)
          ? res.data
          : res.data.results || [];

        setVentas(data);
      } catch (error) {
        console.error("❌ Error al cargar ventas:", error);
        Swal.fire("Error", "Error al cargar las ventas.", "error");
      } finally {
        setLoading(false);
      }
    };

    fetchVentas();
  }, []);

  // ✏️ Cambiar estado a "entregado"
  const handleEditarEstado = async (id) => {
    const confirm = await Swal.fire({
      title: "¿Marcar como ENTREGADA?",
      text: "Esta acción actualizará el estado de la venta.",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#16a34a",
      cancelButtonColor: "#d33",
      confirmButtonText: "Sí, marcar como entregada",
      cancelButtonText: "Cancelar",
    });

    if (!confirm.isConfirmed) return;

    try {
      const token = localStorage.getItem("access");

      await axios.patch(
        `${API_URL}/api/ventas/${id}/editar/`,
        { estado: "entregado" },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setVentas((prev) =>
        prev.map((v) => (v.id === id ? { ...v, estado: "entregado" } : v))
      );

      Swal.fire("✅ Éxito", "Venta actualizada a 'entregado'.", "success");
    } catch (error) {
      console.error("❌ Error al actualizar estado:", error);
      Swal.fire("Error", "No se pudo actualizar la venta.", "error");
    }
  };

  // 👁️ Ver detalle de venta
  const handleVerDetalle = (venta) => {
    navigate(`/admin/ventas/detalle/${venta.id}`, { state: { venta } });
  };

  if (loading) {
    return (
      <section className="p-10 text-center text-gray-400">
        Cargando ventas...
      </section>
    );
  }

  return (
    <section className="bg-[#0f172a] text-gray-100 p-8 rounded-2xl border border-gray-700 shadow-lg">
      <div className="flex flex-col md:flex-row justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-accent mb-4 md:mb-0">
          Ventas Registradas
        </h1>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-[#1e293b] border border-gray-700 rounded-xl">
          <thead>
            <tr className="bg-[#0f172a] text-gray-300 text-left text-sm uppercase tracking-wide">
              <th className="px-6 py-3">#</th>
              <th className="px-6 py-3">Cliente</th>
              <th className="px-6 py-3">Fecha</th>
              <th className="px-6 py-3">Total (USD)</th>
              <th className="px-6 py-3">Estado</th>
              <th className="px-6 py-3 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {ventas.length > 0 ? (
              ventas.map((v, index) => (
                <tr
                  key={v.id}
                  className="border-t border-gray-700 hover:bg-[#334155] transition"
                >
                  <td className="px-6 py-3">{index + 1}</td>
                  <td className="px-6 py-3 font-semibold">{v.usuario}</td>
                  <td className="px-6 py-3">
                    {new Date(v.fecha).toLocaleString()}
                  </td>
                  <td className="px-6 py-3 font-bold text-green-400">
                    ${parseFloat(v.total).toFixed(2)}
                  </td>
                  <td className="px-6 py-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        v.estado === "pagado"
                          ? "bg-yellow-500/20 text-yellow-300"
                          : v.estado === "entregado"
                          ? "bg-green-500/20 text-green-300"
                          : "bg-gray-500/20 text-gray-300"
                      }`}
                    >
                      {v.estado}
                    </span>
                  </td>

                  <td className="px-6 py-3 flex justify-center gap-4 text-lg">
                    <button
                      onClick={() => handleVerDetalle(v)}
                      className="text-blue-400 hover:text-blue-300 transition"
                      title="Ver detalle"
                    >
                      <FaEye />
                    </button>

                    {v.estado !== "entregado" && (
                      <button
                        onClick={() => handleEditarEstado(v.id)}
                        className="text-yellow-400 hover:text-yellow-300 transition"
                        title="Marcar como entregado"
                      >
                        <FaEdit />
                      </button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="6"
                  className="text-center text-gray-400 py-6 italic"
                >
                  No hay ventas registradas.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};
