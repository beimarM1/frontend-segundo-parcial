import { useEffect, useState } from "react";
import { FaBox, FaUsers, FaShoppingCart, FaChartLine } from "react-icons/fa";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

export const DashboardPage = () => {
  const [stats, setStats] = useState({
    products: 128,
    users: 42,
    orders: 73,
    revenue: 15800,
  });

  const [chartData, setChartData] = useState([
    { month: "Ene", ventas: 3200 },
    { month: "Feb", ventas: 4100 },
    { month: "Mar", ventas: 3700 },
    { month: "Abr", ventas: 4900 },
    { month: "May", ventas: 5800 },
    { month: "Jun", ventas: 6400 },
  ]);

  useEffect(() => {
    // Aquí podrías hacer un fetch a tu API Django
    // Ejemplo: axios.get("/api/admin/stats/").then(...)
  }, []);

  return (
    <section className="min-h-screen w-full bg-transparent text-gray-100">
      <h1 className="text-3xl font-bold text-accent mb-8">Panel de Control</h1>

      {/* Tarjetas de métricas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
        <div className="bg-[#1e293b] border border-gray-700 rounded-2xl p-5 shadow-md flex items-center gap-4">
          <FaBox className="text-accent text-3xl" />
          <div>
            <h3 className="text-gray-400 text-sm">Productos</h3>
            <p className="text-2xl font-bold">{stats.products}</p>
          </div>
        </div>

        <div className="bg-[#1e293b] border border-gray-700 rounded-2xl p-5 shadow-md flex items-center gap-4">
          <FaUsers className="text-blue-400 text-3xl" />
          <div>
            <h3 className="text-gray-400 text-sm">Usuarios</h3>
            <p className="text-2xl font-bold">{stats.users}</p>
          </div>
        </div>

        <div className="bg-[#1e293b] border border-gray-700 rounded-2xl p-5 shadow-md flex items-center gap-4">
          <FaShoppingCart className="text-purple-400 text-3xl" />
          <div>
            <h3 className="text-gray-400 text-sm">Pedidos</h3>
            <p className="text-2xl font-bold">{stats.orders}</p>
          </div>
        </div>

        <div className="bg-[#1e293b] border border-gray-700 rounded-2xl p-5 shadow-md flex items-center gap-4">
          <FaChartLine className="text-green-400 text-3xl" />
          <div>
            <h3 className="text-gray-400 text-sm">Ingresos</h3>
            <p className="text-2xl font-bold">${stats.revenue.toLocaleString()}</p>
          </div>
        </div>
      </div>

      {/* Gráfico de ventas */}
      <div className="bg-[#1e293b] border border-gray-700 rounded-2xl p-6 shadow-lg">
        <h2 className="text-xl font-semibold mb-4 text-accent">📈 Ventas Mensuales</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="month" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip
              contentStyle={{ backgroundColor: "#0f172a", border: "1px solid #3b82f6", color: "#fff" }}
            />
            <Line type="monotone" dataKey="ventas" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};
