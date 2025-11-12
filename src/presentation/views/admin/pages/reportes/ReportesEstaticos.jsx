import { useState } from "react";

export default function ReportesEstaticos() {
  const [tipo, setTipo] = useState("ventas");
  const [formato, setFormato] = useState("pdf");
  const [reporte, setReporte] = useState(null);
  const token = localStorage.getItem("access");
const API_URL = import.meta.env.VITE_API_URL;

  const generar = async () => {
    const res = await fetch(`${API_URL}/api/reportes/generar/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        tipo,
        formato,
        descripcion: "Reporte generado desde interfaz web",
        incluir_graficos: true,
      }),
    });
    const data = await res.json();
    if (res.ok) setReporte(data.reporte);
    else alert(data.error || "Error al generar reporte");
  };

  return (
    <section className="p-6 bg-[#0f172a] text-gray-100 rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-green-400">
        🧾 Reportes Estáticos
      </h2>
      <label className="block mb-2">Tipo de reporte</label>
      <select
        value={tipo}
        onChange={(e) => setTipo(e.target.value)}
        className="w-full p-2 rounded bg-gray-800 border border-gray-600"
      >
        <option value="ventas">Ventas</option>
        <option value="productos">Productos</option>
        <option value="clientes">Clientes</option>
        <option value="inventario">Inventario</option>
        <option value="financiero">Financiero</option>
      </select>

      <label className="block mt-4 mb-2">Formato</label>
      <select
        value={formato}
        onChange={(e) => setFormato(e.target.value)}
        className="w-full p-2 rounded bg-gray-800 border border-gray-600"
      >
        <option value="pdf">PDF</option>
        <option value="excel">Excel</option>
        <option value="json">JSON</option>
      </select>

      <button
        onClick={generar}
        className="mt-4 bg-green-500 hover:bg-green-600 px-6 py-2 rounded-lg font-semibold text-white"
      >
        Generar Reporte
      </button>

      {reporte && (
        <div className="mt-4 border-t border-gray-700 pt-3">
          <p>✅ {reporte.tipo_display}</p>
          <a href={reporte.archivo_url} className="text-green-400 underline">
            Descargar archivo
          </a>
        </div>
      )}
    </section>
  );
}
