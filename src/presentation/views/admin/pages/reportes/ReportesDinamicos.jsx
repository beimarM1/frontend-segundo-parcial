import { useState } from "react";

export default function ReportesDinamicos() {
  const [prompt, setPrompt] = useState("");
  const [reporte, setReporte] = useState(null);
  const [loading, setLoading] = useState(false);
const API_URL = import.meta.env.VITE_API_URL;

  const token = localStorage.getItem("access");

  const generarReporte = async () => {
    setLoading(true);
    setReporte(null);
    try {
      const res = await fetch(`${API_URL}/api/reportes/generar-dinamico/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ prompt }),
      });

      const data = await res.json();
      if (res.ok) setReporte(data.reporte);
      else alert(data.error || "Error al generar el reporte");
    } catch (error) {
      alert("Error de conexión con el servidor");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="p-6 bg-[#0f172a] text-gray-100 rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-sky-400">📊 Reportes Dinámicos (IA)</h2>

      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Ejemplo: Quiero un reporte de ventas de octubre en PDF agrupado por producto"
        className="w-full h-32 p-3 rounded-lg bg-gray-800 text-gray-200 border border-gray-600"
      ></textarea>

      <button
        onClick={generarReporte}
        disabled={loading}
        className="mt-4 bg-sky-500 hover:bg-sky-600 px-6 py-2 rounded-lg font-semibold text-white"
      >
        {loading ? "Generando..." : "Generar Reporte"}
      </button>

      {reporte && (
        <div className="mt-6 border-t border-gray-700 pt-4">
          <p>✅ <strong>Tipo:</strong> {reporte.tipo_display}</p>
          <p><strong>Formato:</strong> {reporte.formato_display}</p>
          <a
            href={reporte.archivo_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-400 underline"
          >
            Descargar archivo
          </a>
        </div>
      )}
    </section>
  );
}
