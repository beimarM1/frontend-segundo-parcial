import { useState, useRef, useEffect } from "react";
import {
  FaMicrophone,
  FaStop,
  FaDownload,
  FaFilePdf,
  FaFileExcel,
  FaChartLine,
  FaChartBar,
  FaClock,
} from "react-icons/fa";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

export default function Reportes() {
  const [texto, setTexto] = useState("");
  const [grabando, setGrabando] = useState(false);
  const [reporte, setReporte] = useState(null);
  const [historial, setHistorial] = useState([]);
  const [datosPrediccion, setDatosPrediccion] = useState([]);
  const recognitionRef = useRef(null);

  // 📊 Datos simulados para el dashboard
  useEffect(() => {
    const mockPrediccion = [
      { mes: "Enero", ventas_reales: 12000, ventas_predichas: 12500 },
      { mes: "Febrero", ventas_reales: 15000, ventas_predichas: 15200 },
      { mes: "Marzo", ventas_reales: 14000, ventas_predichas: 14500 },
      { mes: "Abril", ventas_reales: 16000, ventas_predichas: 16500 },
      { mes: "Mayo", ventas_reales: 17000, ventas_predichas: 17500 },
    ];
    setDatosPrediccion(mockPrediccion);
  }, []);

  // 🎙️ Reconocimiento de voz (mock visual)
  const toggleGrabacion = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Tu navegador no soporta reconocimiento de voz.");
      return;
    }

    if (!grabando) {
      const recognition = new SpeechRecognition();
      recognition.lang = "es-ES";
      recognition.interimResults = false;
      recognitionRef.current = recognition;

      recognition.onstart = () => setGrabando(true);
      recognition.onresult = (e) => {
        const transcripcion = e.results[0][0].transcript;
        setTexto(transcripcion);
      };
      recognition.onend = () => setGrabando(false);
      recognition.start();
    } else {
      recognitionRef.current?.stop();
      setGrabando(false);
    }
  };

  // 🚀 Generar reporte (simulado)
  const generarReporte = () => {
    if (!texto.trim()) return alert("Escribe o dicta un prompt para generar un reporte.");
    const nuevoReporte = {
      id: historial.length + 1,
      fecha: new Date().toLocaleString(),
      descripcion: texto,
      formato: texto.toLowerCase().includes("excel") ? "Excel" : "PDF",
      url: "#",
    };
    setReporte(nuevoReporte);
    setHistorial([nuevoReporte, ...historial]);
    setTexto("");
  };

  return (
    <section className="p-6 space-y-8 bg-[#0f172a] min-h-screen text-gray-100 rounded-2xl shadow-2xl">
      <h1 className="text-3xl font-bold text-purple-400 flex items-center gap-2">
        <FaChartLine /> Reportes Inteligentes SmartSales365
      </h1>

      {/* 🔹 PROMPT Y VOZ */}
      <div className="flex flex-col md:flex-row gap-4">
        <textarea
          className="flex-1 p-3 rounded-lg bg-slate-800 border border-slate-700 focus:ring-2 focus:ring-purple-500"
          rows="2"
          placeholder="Ej: Muéstrame las ventas de enero en Excel agrupadas por cliente..."
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />
        <div className="flex gap-3 items-center">
          <button
            onClick={toggleGrabacion}
            className={`p-3 rounded-full ${
              grabando ? "bg-red-600 animate-pulse" : "bg-green-600"
            } hover:scale-105 transition`}
          >
            {grabando ? <FaStop /> : <FaMicrophone />}
          </button>
          <button
            onClick={generarReporte}
            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold"
          >
            Generar
          </button>
        </div>
      </div>

      {/* 🔹 RESULTADO ACTUAL */}
      {reporte && (
        <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
          <h2 className="font-bold text-lg mb-2 text-purple-300">✅ Reporte Generado</h2>
          <p className="text-sm text-gray-400">{reporte.descripcion}</p>
          <div className="flex gap-3 mt-3">
            <a
              href={reporte.url}
              className="inline-flex items-center gap-2 px-3 py-2 bg-blue-600 rounded-lg hover:bg-blue-700"
            >
              <FaDownload /> Descargar {reporte.formato}
            </a>
          </div>
        </div>
      )}

      {/* 🔹 HISTORIAL DE REPORTES */}
      <div className="bg-slate-800 p-5 rounded-lg border border-slate-700">
        <h2 className="text-xl font-semibold text-purple-300 mb-4 flex items-center gap-2">
          <FaClock /> Historial de Reportes
        </h2>
        {historial.length === 0 ? (
          <p className="text-gray-400">Aún no se han generado reportes.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-700 text-sm uppercase text-gray-300">
                  <th className="px-4 py-2">#</th>
                  <th className="px-4 py-2">Fecha</th>
                  <th className="px-4 py-2">Descripción</th>
                  <th className="px-4 py-2">Formato</th>
                  <th className="px-4 py-2 text-center">Acción</th>
                </tr>
              </thead>
              <tbody>
                {historial.map((r) => (
                  <tr
                    key={r.id}
                    className="border-b border-slate-600 hover:bg-slate-700 transition"
                  >
                    <td className="px-4 py-2">{r.id}</td>
                    <td className="px-4 py-2">{r.fecha}</td>
                    <td className="px-4 py-2">{r.descripcion}</td>
                    <td className="px-4 py-2 text-center">
                      {r.formato === "PDF" ? (
                        <FaFilePdf className="text-red-400 mx-auto" />
                      ) : (
                        <FaFileExcel className="text-green-400 mx-auto" />
                      )}
                    </td>
                    <td className="px-4 py-2 text-center">
                      <button className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded-md flex items-center gap-2 mx-auto">
                        <FaDownload /> Descargar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 🔹 DASHBOARD DE PREDICCIÓN */}
      <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 space-y-6">
        <h2 className="text-xl font-semibold text-purple-300 flex items-center gap-2">
          <FaChartBar /> Dashboard de Ventas y Predicciones
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {/* 📈 Línea temporal */}
          <div className="h-72 bg-slate-900 rounded-lg p-3">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={datosPrediccion}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="mes" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="ventas_reales"
                  stroke="#8884d8"
                  name="Ventas Reales"
                />
                <Line
                  type="monotone"
                  dataKey="ventas_predichas"
                  stroke="#82ca9d"
                  name="Predicciones"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* 📊 Comparativa en barras */}
          <div className="h-72 bg-slate-900 rounded-lg p-3">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={datosPrediccion}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="mes" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="ventas_reales" fill="#8884d8" name="Reales" />
                <Bar dataKey="ventas_predichas" fill="#82ca9d" name="Predicción" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
