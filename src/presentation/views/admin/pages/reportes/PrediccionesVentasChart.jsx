import { useEffect, useState } from "react";
import axios from "axios";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { FaChartBar } from "react-icons/fa";

export const PrediccionesVentasChart = () => {
  const [predicciones, setPredicciones] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("access"); // Obtener el token de localStorage
const API_URL = import.meta.env.VITE_API_URL;

  // Cargar predicciones de ventas al montar
  useEffect(() => {
    const fetchPredicciones = async () => {
      try {
        // Realizar la solicitud con el token en los encabezados
        const res = await axios.get(`${API_URL}/api/predicciones-ventas/`, {
          headers: {
            Authorization: `Bearer ${token}`,  // Incluir el token en el encabezado
          },
        });
        setPredicciones(res.data);  // Asignar los datos a las predicciones
      } catch (error) {
        console.error("❌ Error al cargar las predicciones de ventas:", error);
      } finally {
        setLoading(false);  // Terminar el estado de carga
      }
    };

    fetchPredicciones();
  }, [token]);  // Dependencia para que vuelva a ejecutar cuando el token cambie

  return (
    <section className="bg-[#0f172a] text-gray-100 p-8 rounded-2xl border border-gray-700 shadow-lg">
      <h1 className="text-3xl font-bold text-accent mb-3">Predicciones de Ventas</h1>
      <p className="text-gray-400 mb-6">
        Gráfica con las predicciones de ventas futuras por mes.
      </p>

      {/* 🔹 Gráfico de Predicciones de Ventas */}
      {loading ? (
        <p className="text-gray-400 text-center py-6">Cargando datos...</p>
      ) : predicciones.length === 0 ? (
        <p className="text-gray-400 text-center py-6 italic">
          No hay predicciones disponibles.
        </p>
      ) : (
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={predicciones}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="mes" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="ventas" name="Predicciones de Ventas" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      )}
    </section>
  );
};
