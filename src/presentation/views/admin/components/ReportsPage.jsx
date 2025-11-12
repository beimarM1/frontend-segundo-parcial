import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

export const ReportsPage = () => {
  const data = [
    { month: "Ene", pedidos: 45, ingresos: 3200 },
    { month: "Feb", pedidos: 60, ingresos: 4100 },
    { month: "Mar", pedidos: 52, ingresos: 3700 },
    { month: "Abr", pedidos: 78, ingresos: 4900 },
    { month: "May", pedidos: 90, ingresos: 5800 },
    { month: "Jun", pedidos: 110, ingresos: 6400 },
  ];

  return (
    <section className="text-gray-100">
      <h1 className="text-2xl font-bold text-accent mb-8">📊 Reportes y Análisis</h1>

      <div className="bg-[#1e293b] border border-gray-700 rounded-2xl p-6 shadow-lg">
        <h2 className="text-lg font-semibold mb-4 text-accent">
          Ventas e Ingresos Mensuales
        </h2>

        <ResponsiveContainer width="100%" height={350}>
          <ComposedChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="month" stroke="#94a3b8" />
            <YAxis yAxisId="left" stroke="#94a3b8" />
            <YAxis
              yAxisId="right"
              orientation="right"
              stroke="#94a3b8"
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#0f172a",
                border: "1px solid #3b82f6",
                color: "#fff",
              }}
            />
            <Legend wrapperStyle={{ color: "#94a3b8" }} />
            <Bar
              yAxisId="left"
              dataKey="pedidos"
              fill="#3b82f6"
              radius={[6, 6, 0, 0]}
              barSize={30}
              name="Pedidos"
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="ingresos"
              stroke="#10b981"
              strokeWidth={3}
              dot={{ r: 5 }}
              name="Ingresos ($)"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};
