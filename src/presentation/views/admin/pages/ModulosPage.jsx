import { useState } from "react";
import { AdminPageBase } from "../components/AdminPageBase";

export const ModulosPage = () => {
  const [modulos, setModulos] = useState([
    { id: 1, nombre: "Usuarios", descripcion: "Gestión de usuarios y roles", activo: true },
    { id: 2, nombre: "Productos", descripcion: "Control de inventario y catálogo", activo: true },
    { id: 3, nombre: "Reportes", descripcion: "Visualización de estadísticas del sistema", activo: false },
  ]);

  const toggleActivo = (id) => {
    setModulos((prev) =>
      prev.map((mod) =>
        mod.id === id ? { ...mod, activo: !mod.activo } : mod
      )
    );
  };

  return (
    <section className="bg-[#0f172a] text-gray-100 p-8 rounded-2xl border border-gray-700 shadow-lg">
      <h1 className="text-3xl font-bold text-accent mb-3">Gestión de Módulos</h1>
      <p className="text-gray-400 mb-6">
        Controla los módulos funcionales del sistema y su estado de activación.
      </p>

      {/* Tabla de módulos */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-[#1e293b] border border-gray-700 rounded-xl">
          <thead>
            <tr className="bg-[#0f172a] text-gray-300 text-left text-sm uppercase tracking-wide">
              <th className="px-6 py-3">#</th>
              <th className="px-6 py-3">Nombre</th>
              <th className="px-6 py-3">Descripción</th>
              <th className="px-6 py-3 text-center">Estado</th>
              <th className="px-6 py-3 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {modulos.map((mod) => (
              <tr
                key={mod.id}
                className="border-t border-gray-700 hover:bg-[#334155] transition"
              >
                <td className="px-6 py-3 text-sm">{mod.id}</td>
                <td className="px-6 py-3 text-sm font-semibold">{mod.nombre}</td>
                <td className="px-6 py-3 text-sm text-gray-400">{mod.descripcion}</td>
                <td className="px-6 py-3 text-center">
                  <span
                    className={`px-3 py-1 text-xs rounded-full font-semibold ${
                      mod.activo ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"
                    }`}
                  >
                    {mod.activo ? "Activo" : "Inactivo"}
                  </span>
                </td>
                <td className="px-6 py-3 text-center">
                  <button
                    onClick={() => toggleActivo(mod.id)}
                    className="bg-accent hover:bg-blue-500 text-white text-xs px-4 py-1 rounded-full transition"
                  >
                    {mod.activo ? "Desactivar" : "Activar"}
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
