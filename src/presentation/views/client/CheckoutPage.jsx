import { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { useCart } from "../../context/CardContext";
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY); // ⚙️ Coloca tu clave pública pk_test_...
const API_URL = import.meta.env.VITE_API_URL;

export const CheckoutPage = () => {
  const { cart, clearCart } = useCart();
  const total = cart.reduce((sum, item) => sum + item.precio * item.qty, 0);

  if (cart.length === 0)
    return (
      <p className="text-center text-gray-400 italic mt-10">
        No tienes productos en el carrito 🛒
      </p>
    );

  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm cart={cart} total={total} clearCart={clearCart} />
    </Elements>
  );
};

// ✅ Formulario de pago con tarjeta
const CheckoutForm = ({ cart, total, clearCart }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);

  // 🧾 Procesar pago y registrar venta
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);

    try {
      const token = localStorage.getItem("access");
      if (!token) {
          throw new Error("Token no encontrado. El usuario no está autenticado.");
          }
      // 1️⃣ Crear intento de pago en el backend
      const paymentIntent = await axios.post(
        `${API_URL}/api/stripe/crear-pago/`,
        { monto: total },
        {
          headers: { Authorization: `Bearer ${token}` },



        }
      );

      const clientSecret = paymentIntent.data.client_secret;

      // 2️⃣ Confirmar el pago con la tarjeta
      const cardElement = elements.getElement(CardElement);
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardElement,
        },
      });

      if (result.error) {
        Swal.fire({
          icon: "error",
          title: "Error en el pago",
          text: result.error.message,
        });
      } else if (result.paymentIntent.status === "succeeded") {
        // 3️⃣ Registrar venta en Django
        await registrarVenta(token, cart, total);
        clearCart();

        Swal.fire({
          icon: "success",
          title: "✅ Pago exitoso",
          text: "Tu compra ha sido completada correctamente.",
        });
      }
    } catch (err) {
      console.error("❌ Error en el proceso:", err);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No se pudo procesar el pago.",
      });
    } finally {
      setLoading(false);
    }
  };

  const registrarVenta = async (token, cart, total) => {
    const productos = cart.map((p) => ({
      producto_id: p.id,
      cantidad: p.qty,
    }));

    await axios.post(
      `${API_URL}/api/ventas/registrar/`,
      { productos, total },
      {
        headers: { 
                    "Content-Type": "application/json",  // 🔥 Añadir esto
                    Authorization: `Bearer ${token}` },
      }
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="container mx-auto max-w-lg bg-secondary p-8 rounded-xl shadow-lg text-gray-100"
    >
      <h2 className="text-2xl font-bold mb-6 text-accent">💳 Pagar con tarjeta</h2>

      <div className="mb-6">
        <CardElement
          className="p-3 border border-gray-600 rounded-lg bg-[#1e293b]"
          options={{
            style: {
              base: {
                color: "#f1f5f9",
                fontSize: "16px",
                "::placeholder": { color: "#94a3b8" },
              },
              invalid: { color: "#f87171" },
            },
          }}
        />
      </div>

      <div className="flex justify-between mb-4 font-semibold text-lg">
        <span>Total:</span>
        <span>${total.toFixed(2)}</span>
      </div>

      <button
        type="submit"
        disabled={!stripe || loading}
        className={`w-full py-3 rounded-lg text-white font-semibold transition ${
          loading
            ? "bg-gray-500 cursor-not-allowed"
            : "bg-accent hover:bg-blue-500"
        }`}
      >
        {loading ? "Procesando..." : "Pagar ahora 💳"}
      </button>
    </form>
  );
};
