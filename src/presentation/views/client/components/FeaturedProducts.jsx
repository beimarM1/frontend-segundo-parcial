import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export const FeaturedProducts = () => {
  const scrollRef = useRef(null);
  const navigate = useNavigate();
  const [featured, setFeatured] = useState([]);

  // ✅ Cargar productos destacados desde Django
  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/productos/`);
        // Filtrar los que son destacados
        const data = res.data.slice(0, 6);
        setFeatured(data);
      } catch (err) {
        console.error("❌ Error al cargar productos destacados:", err);
      }
    };
    fetchFeatured();
  }, []);

  // 🎠 Movimiento automático
  useEffect(() => {
    const scroll = scrollRef.current;
    const interval = setInterval(() => {
      if (scroll) {
        const maxScroll = scroll.scrollWidth - scroll.clientWidth;
        if (scroll.scrollLeft >= maxScroll)
          scroll.scrollTo({ left: 0, behavior: "smooth" });
        else scroll.scrollBy({ left: 300, behavior: "smooth" });
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [featured]);

  return (
    <section className="relative py-20 bg-gradient-to-r from-secondary to-primary text-textMain overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Título */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-accent">
          🌟 Productos Destacados
        </h2>

        {/* Verifica si hay productos */}
        {featured.length === 0 ? (
          <p className="text-center text-gray-300 italic">
            No hay productos destacados por el momento.
          </p>
        ) : (
          <div
            ref={scrollRef}
            className="flex gap-8 overflow-x-auto scrollbar-hide px-4 scroll-smooth"
          >
            {featured.map((p) => (
              <div
                key={p.id}
                className="min-w-[260px] bg-secondary rounded-2xl shadow-soft hover:shadow-[0_0_25px_rgba(0,168,255,0.25)] transition-all overflow-hidden"
              >
                <img
                  src={p.imagen}
                  alt={p.nombre}
                  className="h-52 w-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-300"
                />
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-textMain">
                    {p.nombre}
                  </h3>
                  <p className="text-accent font-medium mb-3">
                    ${p.precio}
                  </p>
                  <button
                    onClick={() => navigate(`/product/${p.id}`)}
                    className="bg-accent hover:bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-medium transition-all"
                  >
                    Ver producto
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Brillo decorativo */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,168,255,0.1),transparent)] pointer-events-none"></div>
    </section>
  );
};
