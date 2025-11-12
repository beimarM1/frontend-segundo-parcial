import { useState } from "react";

export default function ReportesAudio() {
  const [file, setFile] = useState(null);
  const [reporte, setReporte] = useState(null);
  const token = localStorage.getItem("access");

  const enviarAudio = async () => {
    const formData = new FormData();
    formData.append("archivo_audio", file);

    const res = await fetch("/api/reportes/generar-desde-audio/", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });

    const data = await res.json();
    if (res.ok) setReporte(data.reporte);
    else alert(data.error || "Error al procesar audio");
  };

  return (
    <section className="p-6 bg-[#0f172a] text-gray-100 rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-indigo-400">🎧 Reportes desde Audio</h2>
      <input
        type="file"
        accept=".mp3,.wav"
        onChange={(e) => setFile(e.target.files[0])}
        className="block w-full text-gray-300 bg-gray-800 border border-gray-600 p-2 rounded-lg"
      />

      <button
        onClick={enviarAudio}
        disabled={!file}
        className="mt-4 bg-indigo-500 hover:bg-indigo-600 px-6 py-2 rounded-lg font-semibold text-white"
      >
        Enviar Audio
      </button>

      {reporte && (
        <div className="mt-4 border-t border-gray-700 pt-3">
          <p>✅ {reporte.tipo_display}</p>
          <a href={reporte.archivo_url} className="text-indigo-400 underline">
            Descargar archivo
          </a>
        </div>
      )}
    </section>
  );
}
