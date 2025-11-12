import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CardContext";

export const ProductListPage = () => {
  const [search, setSearch] = useState("");
  const [productos, setProductos] = useState([]);
  const { addToCart } = useCart(); // ✅ ahora tienes acceso al carrito
  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchProductos = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/productos/`);
        setProductos(res.data);
      } catch (err) {
        console.error("❌ Error al obtener productos:", err);
      }
    };
    fetchProductos();
  }, []);

  const filtered = productos.filter((p) =>
    p.nombre.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="container mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold mb-4 text-gray-100">
        Catálogo de Productos
      </h2>

      <input
        type="text"
        placeholder="Buscar producto..."
        className="border border-gray-600 bg-[#1e293b] text-gray-100 rounded-lg px-4 py-2 mb-6 w-full md:w-1/2 focus:ring-2 focus:ring-accent"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="bg-[#1e293b] border border-gray-700 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
          >
            <img
              src={p.imagen}
              alt={p.nombre}
              className="h-48 w-full object-cover opacity-90 hover:opacity-100 transition"
            />

            <div className="p-4">
              <h3 className="text-lg font-semibold text-white">{p.nombre}</h3>
              <p className="text-accent font-medium mb-3">${p.precio}</p>

              <div className="flex justify-between items-center">
                {/* 🔗 Ir a detalles */}
                <Link
                  to={`/product/${p.id}`}
                  className="text-sm text-blue-400 hover:text-blue-300 transition"
                >
                  Ver detalles
                </Link>

                {/* 🛒 Agregar al carrito */}
                <button
                  onClick={() => addToCart(p)}
                  className="bg-accent hover:bg-blue-500 text-white px-3 py-2 rounded-lg text-sm transition"
                >
                  Agregar
                </button>
              </div>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <p className="text-gray-400 text-center col-span-4 mt-8">
            No se encontraron productos.
          </p>
        )}
      </div>
    </section>
  );
};
