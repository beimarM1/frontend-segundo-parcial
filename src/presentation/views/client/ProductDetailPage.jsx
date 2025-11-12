import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { FaShoppingCart } from "react-icons/fa";
import { useCart } from "../../context/CardContext";

export const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart(); // ✅ acceso al carrito
  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/productos/${id}/`);
        setProduct(res.data);
      } catch (err) {
        console.error("❌ Error al cargar producto:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading)
    return (
      <p className="text-center text-gray-400 italic mt-10">
        Cargando producto...
      </p>
    );

  if (!product)
    return (
      <p className="text-center text-red-400 italic mt-10">
        No se encontró el producto.
      </p>
    );

  return (
    <section className="container mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
      <div className="flex justify-center">
        <img
          src={product.imagen}
          alt={product.nombre}
          className="w-full max-w-md rounded-2xl shadow-[0_0_40px_rgba(0,168,255,0.15)]"
        />
      </div>

      <div>
        <h1 className="text-4xl font-bold text-accent mb-4">{product.nombre}</h1>
        <p className="text-gray-300 mb-4 text-lg">
          {product.descripcion || "Sin descripción disponible."}
        </p>

        <p className="text-2xl font-semibold text-highlight mb-6">
          ${product.precio}
        </p>

        {product.descuento > 0 && (
          <p className="text-green-400 text-sm mb-6">
            Descuento: {product.descuento}%
          </p>
        )}

        <div className="flex gap-4">
          <button
            onClick={() => addToCart(product)}
            className="bg-accent hover:bg-blue-500 text-white px-6 py-3 rounded-full font-medium flex items-center gap-2 transition"
          >
            <FaShoppingCart /> Agregar al carrito
          </button>

          <button className="border border-accent text-accent hover:bg-accent hover:text-white px-6 py-3 rounded-full font-medium transition">
            Comprar ahora
          </button>
        </div>

        <div className="mt-8 text-sm text-gray-400">
          <p>
            <strong>Categoría:</strong> {product.categoria_nombre || "N/A"}
          </p>
          <p>
            <strong>Marca:</strong> {product.marca_nombre || "N/A"}
          </p>
          <p>
            <strong>Stock disponible:</strong> {product.stock || 0}
          </p>
        </div>
      </div>
    </section>
  );
};
