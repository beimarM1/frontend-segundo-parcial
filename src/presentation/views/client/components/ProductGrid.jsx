import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import axios from "axios";
import { useCart } from "../../../context/CardContext";
export const ProductGrid = () => {
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart(); // ✅ ahora está dentro del componente
  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/productos/`);
        const data = res.data.slice(0, 6);
        setProducts(data);
      } catch (err) {
        console.error("❌ Error al obtener productos:", err);
      }
    };
    fetchProducts();
  }, []);

  return (
    <section className="bg-primary py-20 px-6">
      <h2 className="text-3xl font-semibold text-accent text-center mb-10">
        Productos populares
      </h2>

      {products.length === 0 ? (
        <p className="text-center text-gray-400 italic">
          No hay productos disponibles por el momento.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 container mx-auto">
          {products.map((p) => (
            <div
              key={p.id}
              className="bg-secondary rounded-2xl overflow-hidden shadow-soft hover:shadow-[0_0_25px_rgba(0,168,255,0.25)] transition-all"
            >
              <img
                src={p.imagen}
                alt={p.nombre}
                className="h-56 w-full object-cover opacity-90 hover:opacity-100 transition-opacity"
              />
              <div className="p-5">
                <h3 className="text-lg font-semibold text-textMain mb-1">
                  {p.nombre}
                </h3>
                <p className="text-accent font-medium mb-4">${p.precio}</p>
                <div className="flex justify-between items-center">
                  <Link
                    to={`/product/${p.id}`}
                    className="text-sm text-textMuted hover:text-accent transition-all"
                  >
                    Ver detalles
                  </Link>
                  <button
                    onClick={() => addToCart(p)} // ✅ agrega al carrito
                    className="flex items-center gap-2 bg-accent hover:bg-blue-500 text-white text-sm px-4 py-2 rounded-full transition-all"
                  >
                    <FaShoppingCart /> Agregar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
