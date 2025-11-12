import { useState } from "react";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";

export const ProductsPage = () => {
  const [products] = useState([
    { id: 1, name: "Laptop Pro 15”", price: 1450, stock: 12 },
    { id: 2, name: "Auriculares Zeta", price: 199, stock: 30 },
    { id: 3, name: "Smartwatch Neo", price: 299, stock: 22 },
  ]);

  return (
    <section className="text-gray-100">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-accent">🛍️ Gestión de Productos</h1>
        <button className="bg-accent hover:bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm transition">
          <FaPlus /> Nuevo Producto
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-700 rounded-xl overflow-hidden">
          <thead className="bg-[#1e293b] text-accent">
            <tr>
              <th className="px-4 py-2 text-left">Nombre</th>
              <th className="px-4 py-2 text-left">Precio</th>
              <th className="px-4 py-2 text-left">Stock</th>
              <th className="px-4 py-2 text-left">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr
                key={p.id}
                className="border-t border-gray-700 hover:bg-[#334155]/40 transition"
              >
                <td className="px-4 py-3">{p.name}</td>
                <td className="px-4 py-3">${p.price}</td>
                <td className="px-4 py-3">{p.stock}</td>
                <td className="px-4 py-3 flex gap-3">
                  <button className="text-blue-400 hover:text-blue-500">
                    <FaEdit />
                  </button>
                  <button className="text-red-400 hover:text-red-500">
                    <FaTrash />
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
