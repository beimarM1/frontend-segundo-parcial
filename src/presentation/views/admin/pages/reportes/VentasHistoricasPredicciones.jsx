import { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { TrendingUp, Calendar, History } from "lucide-react";

export default function VentasHistoricoYPrediccionesChart() {
  const [dataHistorico, setDataHistorico] = useState([]);
  const [dataPredicciones, setDataPredicciones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mesesPrediccion, setMesesPrediccion] = useState(6);
  const [mesesHistoricos, setMesesHistoricos] = useState(12);
  const [inputPrediccion, setInputPrediccion] = useState("6");
  const [inputHistorico, setInputHistorico] = useState("12");
  const API_URL = import.meta.env.VITE_API_URL;

  // Función para cargar datos
  const fetchVentasHistoricoYPredicciones = async (meses) => {
    setLoading(true);
    try {
      const token = localStorage.getItem("access");
      const response = await fetch(
        `${API_URL}/api/ventas-historico-predicciones/?meses=${meses}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      
      if (!response.ok) {
        throw new Error("Error al cargar datos");
      }

      const data = await response.json();
      setDataHistorico(data.historico || []);
      setDataPredicciones(data.predicciones || []);
    } catch (error) {
      console.error("❌ Error al cargar las ventas históricas y predicciones:", error);
    } finally {
      setLoading(false);
    }
  };

  // Cargar datos al montar el componente
  useEffect(() => {
    fetchVentasHistoricoYPredicciones(mesesPrediccion);
  }, []);

  // Manejar cambios en los inputs
  const handleInputPrediccionChange = (e) => {
    setInputPrediccion(e.target.value);
  };

  const handleInputHistoricoChange = (e) => {
    setInputHistorico(e.target.value);
  };

  // Aplicar nueva configuración
  const handleActualizar = () => {
    const mesesPred = parseInt(inputPrediccion);
    const mesesHist = parseInt(inputHistorico);
    
    if (mesesPred < 1 || mesesPred > 24) {
      alert("Los meses de predicción deben estar entre 1 y 24");
      return;
    }
    
    if (mesesHist < 6 || mesesHist > 12) {
      alert("Los meses históricos deben estar entre 6 y 12");
      return;
    }
    
    setMesesPrediccion(mesesPred);
    setMesesHistoricos(mesesHist);
    fetchVentasHistoricoYPredicciones(mesesPred);
  };

  // Filtrar solo los últimos N meses históricos
  const dataHistoricoFiltrado = dataHistorico.slice(-mesesHistoricos);

  // Combinar datos para el gráfico
  const dataCombinada = [
    ...dataHistoricoFiltrado.map(item => ({
      mes: item.mes,
      ventasHistoricas: item.ventas,
      predicciones: null
    })),
    ...dataPredicciones.map(item => ({
      mes: item.mes,
      ventasHistoricas: null,
      predicciones: item.ventas
    }))
  ];

  return (
    <section className="bg-slate-900 text-gray-100 p-8 rounded-2xl border border-gray-700 shadow-2xl">
      <div className="flex items-center gap-3 mb-3">
        <TrendingUp className="text-blue-400 w-8 h-8" />
        <h1 className="text-3xl font-bold text-blue-400">Ventas Históricas y Predicciones</h1>
      </div>
      
      <p className="text-gray-400 mb-6">
        Visualiza el histórico de ventas recientes y proyecciones futuras basadas en análisis de datos.
      </p>

      {/* Controles de configuración */}
      <div className="mb-6 bg-gray-800/50 p-5 rounded-xl border border-gray-700">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {/* Control de meses históricos */}
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2">
              <History className="text-blue-400 w-5 h-5" />
              <label className="text-gray-300 font-medium">Meses históricos:</label>
            </div>
            <input
              type="number"
              min="6"
              max="12"
              value={inputHistorico}
              onChange={handleInputHistoricoChange}
              onKeyPress={(e) => e.key === 'Enter' && handleActualizar()}
              className="bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none w-20"
            />
            <span className="text-gray-400 text-sm">(6-12)</span>
          </div>

          {/* Control de meses de predicción */}
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2">
              <Calendar className="text-green-400 w-5 h-5" />
              <label className="text-gray-300 font-medium">Meses a predecir:</label>
            </div>
            <input
              type="number"
              min="1"
              max="24"
              value={inputPrediccion}
              onChange={handleInputPrediccionChange}
              onKeyPress={(e) => e.key === 'Enter' && handleActualizar()}
              className="bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-green-500 focus:outline-none w-20"
            />
            <span className="text-gray-400 text-sm">(1-24)</span>
          </div>
        </div>

        <button
          onClick={handleActualizar}
          className="w-full md:w-auto bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white px-8 py-3 rounded-lg font-medium transition-all duration-200 hover:shadow-lg"
        >
          Actualizar Gráfico
        </button>
      </div>

      {/* Información de datos mostrados */}
      {!loading && dataHistorico.length > 0 && (
        <div className="mb-4 bg-yellow-900/20 border border-yellow-700/50 p-3 rounded-lg">
          <p className="text-yellow-300 text-sm">
            ℹ️ Mostrando los últimos <strong>{dataHistoricoFiltrado.length}</strong> meses de <strong>{dataHistorico.length}</strong> meses históricos totales
          </p>
        </div>
      )}

      {/* Gráfico */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400 mx-auto mb-4"></div>
            <p className="text-gray-400">Cargando datos...</p>
          </div>
        </div>
      ) : dataHistorico.length === 0 ? (
        <div className="text-center py-20 bg-gray-800/30 rounded-lg">
          <p className="text-gray-400 text-lg italic">
            No hay datos históricos de ventas disponibles.
          </p>
        </div>
      ) : (
        <div className="bg-gray-800/30 p-6 rounded-xl">
          <ResponsiveContainer width="100%" height={450}>
            <LineChart data={dataCombinada}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="mes" 
                stroke="#9CA3AF"
                tick={{ fill: '#9CA3AF' }}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis 
                stroke="#9CA3AF"
                tick={{ fill: '#9CA3AF' }}
                tickFormatter={(value) => `$${value.toLocaleString()}`}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: '#1f2937',
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#fff'
                }}
                formatter={(value) => [`$${value?.toLocaleString()}`, '']}
              />
              <Legend 
                wrapperStyle={{
                  paddingTop: '20px'
                }}
              />
              
              {/* Línea de Ventas Históricas */}
              <Line
                type="monotone"
                dataKey="ventasHistoricas"
                name="Ventas Históricas"
                stroke="#3b82f6"
                strokeWidth={3}
                dot={{ fill: '#3b82f6', r: 5 }}
                activeDot={{ r: 7, fill: '#60a5fa' }}
              />
              
              {/* Línea de Predicciones */}
              <Line
                type="monotone"
                dataKey="predicciones"
                name="Predicciones"
                stroke="#10b981"
                strokeWidth={3}
                strokeDasharray="8 4"
                dot={{ fill: '#10b981', r: 5 }}
                activeDot={{ r: 7, fill: '#34d399' }}
              />
            </LineChart>
          </ResponsiveContainer>

          {/* Leyenda adicional */}
          <div className="mt-6 flex gap-8 justify-center text-sm">
            <div className="flex items-center gap-3">
              <div className="w-16 h-1 bg-blue-500 rounded"></div>
              <span className="text-gray-300 font-medium">Datos Históricos</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-16 h-1 bg-green-500 rounded relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-pulse"></div>
              </div>
              <span className="text-gray-300 font-medium">Predicciones Futuras</span>
            </div>
          </div>
        </div>
      )}

      {/* Resumen de datos */}
      {!loading && dataHistorico.length > 0 && (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-900/20 border border-blue-700 p-5 rounded-lg">
            <p className="text-blue-400 font-semibold mb-1 text-sm">En Gráfico</p>
            <p className="text-3xl font-bold">{dataHistoricoFiltrado.length}</p>
            <p className="text-gray-400 text-xs mt-1">meses históricos</p>
          </div>
          <div className="bg-green-900/20 border border-green-700 p-5 rounded-lg">
            <p className="text-green-400 font-semibold mb-1 text-sm">Predicciones</p>
            <p className="text-3xl font-bold">{dataPredicciones.length}</p>
            <p className="text-gray-400 text-xs mt-1">meses proyectados</p>
          </div>
          <div className="bg-purple-900/20 border border-purple-700 p-5 rounded-lg">
            <p className="text-purple-400 font-semibold mb-1 text-sm">Total Visible</p>
            <p className="text-3xl font-bold">{dataHistoricoFiltrado.length + dataPredicciones.length}</p>
            <p className="text-gray-400 text-xs mt-1">meses en gráfico</p>
          </div>
        </div>
      )}
    </section>
  );
}