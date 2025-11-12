import { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

export const UsuariosListaPage = () => {
  const API_URL = import.meta.env.VITE_API_URL;
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    const fetchUsuarios = async () => {
      try {
        const token = localStorage.getItem("access");
        const res = await axios.get(`${API_URL}/api/usuarios/`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setUsuarios(res.data);
      } catch (err) {
        console.error("❌ Error al obtener usuarios:", err);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "No se pudieron cargar los usuarios.",
        });
      }
    };

    fetchUsuarios();
  }, []);

  return (
    <section className="bg-[#0f172a] text-gray-100 p-8 rounded-2xl border border-gray-700 shadow-lg">
      <h1 className="text-3xl font-bold text-accent mb-3">Lista de Usuarios</h1>
      <p className="text-gray-400 mb-6">
        Visualiza y administra todos los usuarios registrados en el sistema.
      </p>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-[#1e293b] border border-gray-700 rounded-xl">
          <thead>
            <tr className="bg-[#0f172a] text-gray-300 text-left text-sm uppercase tracking-wide">
              <th className="px-6 py-3">#</th>
              <th className="px-6 py-3">Nombre</th>
              <th className="px-6 py-3">Email</th>
              <th className="px-6 py-3">Rol</th>
              <th className="px-6 py-3 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((u, i) => (
              <tr
                key={u.id}
                className="border-t border-gray-700 hover:bg-[#334155] transition"
              >
                <td className="px-6 py-3 text-sm">{i + 1}</td>
                <td className="px-6 py-3 text-sm font-semibold">
                  {u.nombre || u.username}
                </td>
                <td className="px-6 py-3 text-sm">{u.email}</td>
                <td className="px-6 py-3 text-sm">{u.rol_nombre || "N/A"}</td>
                <td className="px-6 py-3 text-center">
                  <button className="text-blue-400 hover:underline mr-2">
                    Editar
                  </button>
                  <button className="text-red-400 hover:underline">
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};
