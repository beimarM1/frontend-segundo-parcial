import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import axios from "axios";
import Swal from "sweetalert2";

export const ListarProductosPage = () => {
  const navigate = useNavigate();
  const [productos, setProductos] = useState([]);
  const API_URL = import.meta.env.VITE_API_URL;

  // 🔹 Cargar productos desde el backend
  useEffect(() => {
    const fetchProductos = async () => {
      try {
        const token = localStorage.getItem("access"); // Token JWT del login

        const res = await axios.get(`${API_URL}/api/productos/`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setProductos(res.data);
      } catch (error) {
        console.error("❌ Error al obtener productos:", error);
        Swal.fire(
          "Error",
          error.response?.data?.detail || "No se pudieron cargar los productos",
          "error"
        );
      }
    };

    fetchProductos();
  }, []);

  // 🗑️ Eliminar producto
  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "¿Eliminar producto?",
      text: "Esta acción no se puede deshacer.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#d33",
    });

    if (!confirm.isConfirmed) return;

    try {
      const token = localStorage.getItem("access");
      await axios.delete(`${API_URL}/api/productos/${id}/`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setProductos(productos.filter((p) => p.id !== id));
      Swal.fire("✅ Eliminado", "El producto fue eliminado correctamente.", "success");
    } catch (error) {
      console.error("❌ Error al eliminar:", error);
      Swal.fire(
        "Error",
        error.response?.data?.detail || "No se pudo eliminar el producto",
        "error"
      );
    }
  };

  // ✏️ Redirige al formulario de edición
  const handleEdit = (id) => {
    navigate(`/admin/productos/editar/${id}`);
  };

  return (
    <section className="bg-[#0f172a] text-gray-100 p-8 rounded-2xl border border-gray-700 shadow-lg">
      {/* Encabezado */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-accent mb-4 md:mb-0">
          Lista de Productos
        </h1>
        <button
          onClick={() => navigate("/admin/productos/registrar")}
          className="flex items-center gap-2 bg-accent hover:bg-blue-500 text-white px-5 py-2 rounded-md transition"
        >
          <FaPlus /> Crear nuevo producto
        </button>
      </div>

      <p className="text-gray-400 mb-6">
        Visualiza, edita o elimina los productos del inventario.
      </p>

      {/* Tabla */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-[#1e293b] border border-gray-700 rounded-xl">
          <thead>
            <tr className="bg-[#0f172a] text-gray-300 text-left text-sm uppercase tracking-wide">
              <th className="px-6 py-3">#</th>
              <th className="px-6 py-3">Nombre</th>
              <th className="px-6 py-3">Marca</th>
              <th className="px-6 py-3">Categoría</th>
              <th className="px-6 py-3">Precio</th>
              <th className="px-6 py-3">Stock</th>
              <th className="px-6 py-3 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.length > 0 ? (
              productos.map((p, index) => (
                <tr
                  key={p.id}
                  className="border-t border-gray-700 hover:bg-[#334155] transition"
                >
                  <td className="px-6 py-3 text-sm">{index + 1}</td>
                  <td className="px-6 py-3 text-sm font-semibold">{p.nombre}</td>
                  <td className="px-6 py-3 text-sm">{p.marca_nombre || "—"}</td>
                  <td className="px-6 py-3 text-sm">{p.categoria_nombre || "—"}</td>
                  <td className="px-6 py-3 text-sm">${p.precio}</td>
                  <td className="px-6 py-3 text-sm">{p.stock}</td>
                  <td className="px-6 py-3 text-center flex justify-center gap-3">
                    {/* Editar */}
                    <button
                      onClick={() => handleEdit(p.id)}
                      className="text-yellow-400 hover:text-yellow-300 transition"
                      title="Editar producto"
                    >
                      <FaEdit />
                    </button>

                    {/* Eliminar */}
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="text-red-500 hover:text-red-400 transition"
                      title="Eliminar producto"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="7"
                  className="text-center py-6 text-gray-500 italic"
                >
                  No hay productos registrados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};
