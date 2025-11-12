    import { useState, useRef } from "react";

    export default function ReportesVoz() {
    const [texto, setTexto] = useState("");
    const [reporte, setReporte] = useState(null);
    const [grabando, setGrabando] = useState(false);
    const [transcribiendo, setTranscribiendo] = useState(false);
    const recognitionRef = useRef(null);
    const token = localStorage.getItem("access");
    const API_URL = import.meta.env.VITE_API_URL;

    // 🎙️ Iniciar reconocimiento de voz
    const iniciarEscucha = () => {
        try {
        const SpeechRecognition =
            window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            alert(
            "❌ Tu navegador no soporta reconocimiento de voz. Usa Chrome o Edge."
            );
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.lang = "es-ES";
        recognition.interimResults = true; // ✅ resultados parciales
        recognition.continuous = true; // ✅ escucha continua
        recognition.maxAlternatives = 1;

        recognition.onstart = () => {
            console.log("🎧 Reconocimiento iniciado");
            setGrabando(true);
            setTexto("");
            setReporte(null);
        };

        recognition.onresult = (event) => {
            const resultados = Array.from(event.results)
            .map((res) => res[0].transcript)
            .join(" ");
            setTexto(resultados); // ✅ actualiza mientras hablas
        };

        recognition.onerror = (event) => {
            console.error("Error de voz:", event.error);
            alert("⚠️ Error al capturar voz: " + event.error);
            setGrabando(false);
        };

        recognition.onend = () => {
            console.log("🛑 Reconocimiento finalizado");
            setGrabando(false);

            // Si terminó y hay texto, lo enviamos
            if (texto.trim()) {
            enviarPrompt(texto);
            }

            // 🔁 Reinicia automáticamente si estaba grabando y sin error
            if (grabando) {
            recognition.start();
            }
        };

        recognitionRef.current = recognition;
        recognition.start();
        } catch (err) {
        console.error(err);
        alert("⚠️ No se pudo iniciar el reconocimiento de voz.");
        }
    };

    // ✋ Detener reconocimiento manualmente
    const detenerEscucha = () => {
        if (recognitionRef.current) {
        recognitionRef.current.stop();
        setGrabando(false);
        console.log("🛑 Grabación detenida manualmente");
        }
    };

    // 📦 Enviar texto transcrito al backend
    const enviarPrompt = async (texto_voz) => {
        setTranscribiendo(true);
        console.log("🚀 Enviando prompt:", texto_voz);

        try {
        const res = await fetch(
            `${API_URL}/api/reportes/generar-por-voz/`,
            {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ texto_voz }),
            }
        );

        // 🧩 Detectar si la respuesta es realmente JSON
        const contentType = res.headers.get("content-type");
        if (!contentType || !contentType.includes("application/json")) {
            const html = await res.text();
            console.error(
            "⚠️ Respuesta inesperada del servidor (no JSON):",
            html.slice(0, 200)
            );
            alert(
            "⚠️ El servidor devolvió una respuesta inesperada. Revisa la consola."
            );
            return;
        }

        const data = await res.json();
        console.log("📨 Respuesta:", data);

        if (res.ok) {
            const fixedUrl = data.reporte?.archivo_url?.replace(
            "http://testserver",
            `${API_URL}`
            );

            setReporte({
            ...data.reporte,
            archivo_url: fixedUrl,
            });

            console.log("✅ Reporte OK:", fixedUrl);
            alert("✅ Reporte generado correctamente.");
        } else {
            console.warn("⚠️ Error servidor:", data.error);
            alert(data.error || "❌ Error al generar reporte.");
        }
        } catch (error) {
        console.error("💥 Conexión fallida:", error);
        alert("⚠️ Error de conexión con el servidor.");
        } finally {
        setTranscribiendo(false);
        console.log("🕓 Proceso finalizado");
        }
    };

    return (
        <section className="p-6 bg-[#0f172a] text-gray-100 rounded-2xl shadow-lg text-center">
        <h2 className="text-2xl font-bold mb-4 text-purple-400">
            🎙️ Reportes por Voz
        </h2>

        <p className="text-gray-400 mb-3">
            Habla un comando como: <br />
            <span className="italic text-purple-300">
            “Muéstrame un reporte de ventas del mes de octubre en PDF”
            </span>
        </p>

        {/* 🎤 Botones de control */}
        <div className="flex justify-center gap-4 mb-4">
            <button
            onClick={iniciarEscucha}
            disabled={grabando || transcribiendo}
            className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                grabando
                ? "bg-red-600 animate-pulse"
                : "bg-purple-600 hover:bg-purple-700"
            }`}
            >
            {grabando ? "🎧 Escuchando..." : "🎤 Hablar"}
            </button>

            {grabando && (
            <button
                onClick={detenerEscucha}
                className="px-6 py-3 rounded-xl font-semibold bg-gray-700 hover:bg-gray-600"
            >
                ⏹️ Detener
            </button>
            )}
        </div>

        {/* 🗣️ Texto en tiempo real */}
        {texto && (
            <p className="mt-4 text-gray-300 italic max-w-xl mx-auto">
            🗣️ <span className="text-purple-300">“{texto}”</span>
            </p>
        )}

        {/* ⏳ Mensaje de transcripción */}
        {transcribiendo && (
            <p className="mt-2 text-sm text-yellow-400 animate-pulse">
            Generando reporte, espera unos segundos...
            </p>
        )}

        {/* ✅ Resultado */}
        {reporte && (
            <div className="mt-5 bg-gray-800 rounded-lg p-4 border border-gray-700">
            <p className="font-semibold text-green-400">
                ✅ {reporte.tipo_display || "Reporte generado"}
            </p>
            <button
                onClick={() => window.open(reporte.archivo_url, "_blank")}
                className="text-purple-400 underline hover:text-purple-300 mt-2"
            >
                ⬇ Descargar archivo
            </button>
            </div>
        )}
        </section>
    );
    }
