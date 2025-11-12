import { useEffect, useState } from "react";
import axios from "axios";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { FaChartLine } from "react-icons/fa";

export const VentasHistoricasChart = () => {
  const [ventas, setVentas] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("access"); // Obtener el token de localStorage
  const API_URL = import.meta.env.VITE_API_URL;

  // Cargar ventas históricas al montar
  useEffect(() => {
    const fetchVentas = async () => {
      try {
        // Realizar la solicitud con el token en los encabezados
        const res = await axios.get(`${API_URL}/api/ventas-historicas/`, {
          headers: {
            Authorization: `Bearer ${token}`,  // Incluir el token en el encabezado
          },
        });
        setVentas(res.data);
      } catch (error) {
        console.error("❌ Error al cargar las ventas históricas:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchVentas();
  }, [token]); // Dependencia para que vuelva a ejecutar cuando el token cambie

  return (
    <section className="bg-[#0f172a] text-gray-100 p-8 rounded-2xl border border-gray-700 shadow-lg">
      <h1 className="text-3xl font-bold text-accent mb-3">Ventas Históricas</h1>
      <p className="text-gray-400 mb-6">
        Gráfica de las ventas históricas por mes y año.
      </p>

      {/* 🔹 Gráfico de Ventas Históricas */}
      {loading ? (
        <p className="text-gray-400 text-center py-6">Cargando datos...</p>
      ) : ventas.length === 0 ? (
        <p className="text-gray-400 text-center py-6 italic">
          No hay ventas registradas.
        </p>
      ) : (
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={ventas}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="mes" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="total_ventas" stroke="#8884d8" />
          </LineChart>
        </ResponsiveContainer>
      )}
    </section>
  );
};
