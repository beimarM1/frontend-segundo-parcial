import { useState } from "react";
import { FaUserPlus, FaUserEdit, FaUserTimes } from "react-icons/fa";

export const UsersPage = () => {
  const [users] = useState([
    { id: 1, name: "Carlos Pérez", role: "Administrador" },
    { id: 2, name: "Lucía Gómez", role: "Vendedor" },
    { id: 3, name: "Jorge Silva", role: "Cliente" },
  ]);

  return (
    <section className="text-gray-100">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-accent">👥 Gestión de Usuarios</h1>
        <button className="bg-accent hover:bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm transition">
          <FaUserPlus /> Nuevo Usuario
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-700 rounded-xl overflow-hidden">
          <thead className="bg-[#1e293b] text-accent">
            <tr>
              <th className="px-4 py-2 text-left">Nombre</th>
              <th className="px-4 py-2 text-left">Rol</th>
              <th className="px-4 py-2 text-left">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr
                key={u.id}
                className="border-t border-gray-700 hover:bg-[#334155]/40 transition"
              >
                <td className="px-4 py-3">{u.name}</td>
                <td className="px-4 py-3">{u.role}</td>
                <td className="px-4 py-3 flex gap-3">
                  <button className="text-blue-400 hover:text-blue-500">
                    <FaUserEdit />
                  </button>
                  <button className="text-red-400 hover:text-red-500">
                    <FaUserTimes />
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
