import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaTag } from "react-icons/fa";
import axios from "axios";

export const DiscountProducts = () => {
  const [discounts, setDiscounts] = useState([]);
  const API_URL = import.meta.env.VITE_API_URL;

  // ✅ Cargar productos con descuento desde Django
  useEffect(() => {
    const fetchDiscounts = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/productos/`);
        // Filtra los productos que tienen descuento > 0
        const data = res.data.slice(0, 6);
        setDiscounts(data);
      } catch (err) {
        console.error("❌ Error al cargar productos con descuento:", err);
      }
    };
    fetchDiscounts();
  }, []);

  return (
    <section className="bg-gradient-to-r from-primary to-secondary py-20 text-textMain relative overflow-hidden">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-accent mb-12">
          🔥 Ofertas Especiales
        </h2>

        {discounts.length === 0 ? (
          <p className="text-center text-gray-300 italic">
            No hay productos con descuento actualmente.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
            {discounts.map((item) => {
              const precioFinal = (
                item.precio -
                (item.precio * item.descuento) / 100
              ).toFixed(2);

              return (
                <div
                  key={item.id}
                  className="bg-secondary rounded-2xl shadow-soft hover:shadow-[0_0_25px_rgba(0,168,255,0.25)] transition-all overflow-hidden relative group"
                >
                  {/* Etiqueta de descuento */}
                  <div className="absolute top-3 left-3 bg-highlight text-white text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1 z-10">
                    <FaTag /> -{item.descuento}%
                  </div>

                  {/* Imagen */}
                  <img
                    src={item.imagen}
                    alt={item.nombre}
                    className="h-52 w-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                  />

                  {/* Contenido */}
                  <div className="p-5">
                    <h3 className="font-semibold text-lg text-textMain mb-1">
                      {item.nombre}
                    </h3>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-textMuted line-through text-sm">
                        ${item.precio}
                      </span>
                      <span className="text-accent font-bold text-lg">
                        ${precioFinal}
                      </span>
                    </div>
                    <Link
                      to={`/product/${item.id}`}
                      className="inline-block bg-accent hover:bg-blue-500 text-white px-5 py-2 rounded-full text-sm font-medium transition-all"
                    >
                      Ver oferta
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Brillo decorativo */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(0,168,255,0.1),transparent)] pointer-events-none"></div>
    </section>
  );
};
