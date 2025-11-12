import { Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CardContext";
export const CartPage = () => {
  const { cart, removeFromCart, updateQty } = useCart();
  const navigate = useNavigate(); // ✅ mover esto DENTRO del componente

  const total = cart
    .reduce((sum, item) => sum + item.precio * item.qty, 0)
    .toFixed(2);

  if (cart.length === 0)
    return (
      <p className="text-center text-gray-400 italic mt-10">
        Tu carrito está vacío 🛒
      </p>
    );

  return (
    <section className="container mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold text-gray-100 mb-6">
        🛍️ Carrito de Compras
      </h2>

      <div className="bg-secondary rounded-xl shadow p-6">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between border-b border-gray-700 py-4 last:border-none"
          >
            <div className="flex items-center gap-4">
              <img
                src={item.imagen}
                alt={item.nombre}
                className="w-16 h-16 rounded-md"
              />
              <div>
                <p className="font-semibold text-gray-100">{item.nombre}</p>
                <p className="text-gray-400">${item.precio}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQty(item.id, item.qty - 1)}
                className="border border-gray-500 rounded px-2 text-gray-300"
              >
                -
              </button>
              <span>{item.qty}</span>
              <button
                onClick={() => updateQty(item.id, item.qty + 1)}
                className="border border-gray-500 rounded px-2 text-gray-300"
              >
                +
              </button>
            </div>

            <p className="font-semibold text-gray-100">
              ${(item.precio * item.qty).toFixed(2)}
            </p>
            <Trash2
              onClick={() => removeFromCart(item.id)}
              className="text-gray-500 cursor-pointer hover:text-red-500 transition"
            />
          </div>
        ))}

        <div className="flex justify-between items-center mt-6 font-semibold text-lg text-gray-200">
          <span>Total</span>
          <span>${total}</span>
        </div>

        <button
          onClick={() => navigate("/checkout")}
          className="w-full bg-accent text-white py-3 mt-6 rounded-lg hover:bg-blue-500 transition"
        >
          Ir al pago 💳
        </button>
      </div>
    </section>
  );
};
