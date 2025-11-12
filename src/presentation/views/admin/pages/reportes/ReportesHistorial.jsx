import { useEffect, useState } from "react";
import {
  FaDownload,
  FaFilePdf,
  FaFileExcel,
  FaClock,
  FaUser,
  FaDatabase,
} from "react-icons/fa";

export default function ReportesHistorial() {
  const [reportes, setReportes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const token = localStorage.getItem("access");
const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const obtenerHistorial = async () => {
      try {
        console.log("📡 Cargando historial...");
        const res = await fetch(`${API_URL}/api/reportes/historial/`, {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          console.warn("⚠️ Error HTTP:", res.status);
          const txt = await res.text();
          console.error(txt);
          return;
        }

        const data = await res.json();
        setReportes(data.reportes || []);
        console.log("✅ Historial recibido:", data);
      } catch (err) {
        console.error("💥 Error al obtener historial:", err);
      } finally {
        setCargando(false);
      }
    };

    obtenerHistorial();
  }, [token]);

  return (
    <section className="p-6 bg-[#0f172a] text-gray-100 rounded-2xl shadow-2xl">
      <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-purple-400">
        <FaClock /> Historial de Reportes Generados
      </h2>

      {/* Estado de carga */}
      {cargando ? (
        <p className="text-yellow-400 animate-pulse text-center py-4">
          Cargando historial...
        </p>
      ) : reportes.length === 0 ? (
        <div className="text-center py-8 text-gray-400 italic">
          🕓 No hay reportes generados aún.
        </div>
      ) : (
        <div className="overflow-x-auto bg-slate-800 p-5 rounded-xl border border-slate-700">
          <table className="w-full border-collapse text-sm">
            <thead className="bg-slate-900 text-gray-300 uppercase text-xs">
              <tr>
                <th className="p-3 text-left">#</th>
                <th className="p-3 text-left">Tipo</th>
                <th className="p-3 text-left">Formato</th>
                <th className="p-3 text-left">Generado por</th>
                <th className="p-3 text-left">Fecha</th>
                <th className="p-3 text-left">Rango</th>
                <th className="p-3 text-left">Acción</th>
              </tr>
            </thead>

            <tbody>
              {reportes.map((r, i) => (
                <tr
                  key={r.id}
                  className="border-b border-slate-700 hover:bg-slate-700/50 transition"
                >
                  <td className="p-3 text-gray-400">{i + 1}</td>
                  <td className="p-3 flex items-center gap-2">
                    <FaDatabase className="text-blue-400" />
                    <span>{r.tipo_display}</span>
                  </td>
                  <td className="p-3 text-center">
                    {r.formato_display === "PDF" ? (
                      <FaFilePdf className="text-red-400 text-lg mx-auto" />
                    ) : (
                      <FaFileExcel className="text-green-400 text-lg mx-auto" />
                    )}
                  </td>
                  <td className="p-3 flex items-center gap-2 text-gray-300">
                    <FaUser className="text-purple-400" />
                    {r.generado_por_username || "—"}
                  </td>
                  <td className="p-3 text-gray-300">
                    {new Date(r.fecha_generacion).toLocaleString("es-BO")}
                  </td>
                  <td className="p-3 text-gray-400">
                    {r.fecha_inicio && r.fecha_fin
                      ? `${r.fecha_inicio} → ${r.fecha_fin}`
                      : "—"}
                  </td>
                  <td className="p-3 text-center">
                    {r.archivo_url ? (
                      <a
                        href={r.archivo_url.replace(
                          "http://testserver",
                          `${API_URL}`
                        )}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white text-sm font-semibold transition"
                      >
                        <FaDownload /> Descargar
                      </a>
                    ) : (
                      <span className="text-gray-500">Sin archivo</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
