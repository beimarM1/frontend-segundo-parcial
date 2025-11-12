import { useEffect, useState } from "react";
import axios from "axios";

export const ClientesPage = () => {
  const [clientes, setClientes] = useState([]);
const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchClientes = async () => {
      try {
        const token = localStorage.getItem("access");

        const res = await axios.get(`${API_URL}/api/usuarios/`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        // 🧠 Accedemos a res.data.results si la API está paginada
        const data = Array.isArray(res.data) ? res.data : res.data.results || [];

        // 🔹 Filtrar solo clientes (por nombre o ID de rol)
        const clientesFiltrados = data.filter(
          (u) => u.rol_nombre === "Cliente" || u.rol?.id === 2
        );

        setClientes(clientesFiltrados);
      } catch (error) {
        console.error("❌ Error al obtener clientes:", error);
      }
    };

    fetchClientes();
  }, []);

  return (
    <section className="bg-[#0f172a] text-gray-100 p-8 rounded-2xl border border-gray-700 shadow-lg">
      <h1 className="text-3xl font-bold text-teal-400 mb-3">Clientes</h1>
      <p className="text-gray-400 mb-6">
        Listado de clientes registrados en el sistema.
      </p>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-[#1e293b] border border-gray-700 rounded-xl">
          <thead>
            <tr className="bg-[#0f172a] text-gray-300 text-left text-sm uppercase tracking-wide">
              <th className="px-6 py-3">#</th>
              <th className="px-6 py-3">Usuario</th>
              <th className="px-6 py-3">Correo</th>
              <th className="px-6 py-3 text-center">Estado</th>
            </tr>
          </thead>
          <tbody>
            {clientes.length > 0 ? (
              clientes.map((c, index) => (
                <tr
                  key={c.id}
                  className="border-t border-gray-700 hover:bg-[#334155] transition"
                >
                  <td className="px-6 py-3 text-sm">{index + 1}</td>
                  <td className="px-6 py-3 text-sm font-semibold">
                    {c.username}
                  </td>
                  <td className="px-6 py-3 text-sm">{c.email}</td>
                  <td className="px-6 py-3 text-center">
                    <span
                      className={`px-3 py-1 text-xs rounded-full font-semibold ${
                        c.is_active
                          ? "bg-green-500/20 text-green-400"
                          : "bg-red-500/20 text-red-400"
                      }`}
                    >
                      {c.is_active ? "Activo" : "Inactivo"}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="4"
                  className="text-center text-gray-400 py-6 italic"
                >
                  No hay clientes registrados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};
