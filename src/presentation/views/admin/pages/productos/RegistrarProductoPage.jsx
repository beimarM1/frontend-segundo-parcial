import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
export const RegistrarProductoPage = () => {
  const navigate = useNavigate();

  const [producto, setProducto] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    stock: "",
    marca: "",
    categoria: "",
    imagen: "",
    garantia: "",  // Campo añadido para la duración de la garantía
  });
const API_URL = import.meta.env.VITE_API_URL;

  const [marcas, setMarcas] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [imagenPreview, setImagenPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [subiendo, setSubiendo] = useState(false);

  // ==========================================================
  // 1️⃣ Cargar marcas y categorías
  // ==========================================================
  useEffect(() => {
    const token = localStorage.getItem("access");
    const headers = { Authorization: `Bearer ${token}` };

    const fetchData = async () => {
      try {
        const [resMarcas, resCategorias] = await Promise.all([
          axios.get(`${API_URL}/api/marcas/`, { headers }),
          axios.get(`${API_URL}/api/categorias/`, { headers }),
        ]);

        setMarcas(
          Array.isArray(resMarcas.data)
            ? resMarcas.data
            : resMarcas.data.results
        );
        setCategorias(
          Array.isArray(resCategorias.data)
            ? resCategorias.data
            : resCategorias.data.results
        );
      } catch (err) {
        console.error("❌ Error cargando marcas/categorías:", err);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Error cargando marcas o categorías. Revisa la consola.",
        });
      }
    };

    fetchData();
  }, []);

  // ==========================================================
  // 2️⃣ Manejar cambios
  // ==========================================================
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProducto({ ...producto, [name]: value });
  };

  // ==========================================================
  // 3️⃣ Subir imagen a Cloudinary (con barra de progreso)
  // ==========================================================
  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      Swal.fire({
        icon: "warning",
        title: "Formato inválido",
        text: "Solo se permiten archivos de imagen (jpg, png, etc).",
      });
      return;
    }

    setImagenPreview(URL.createObjectURL(file));
    setSubiendo(true);
    setUploadProgress(0);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", import.meta.env.VITE_CLOUD_PRESET);

    try {
      const res = await axios.post(
        `https://api.cloudinary.com/v1_1/${
          import.meta.env.VITE_CLOUD_NAME
        }/image/upload`,
        formData,
        {
          onUploadProgress: (p) => {
            const percent = Math.round((p.loaded * 100) / p.total);
            setUploadProgress(percent);
          },
        }
      );

      if (res.data.secure_url) {
        setProducto({ ...producto, imagen: res.data.secure_url });
        Swal.fire({
          icon: "success",
          title: "Imagen subida",
          text: "La imagen fue cargada correctamente a Cloudinary.",
          timer: 1500,
          showConfirmButton: false,
        });
      }
    } catch (error) {
      console.error("❌ Error subiendo imagen:", error);
      Swal.fire({
        icon: "error",
        title: "Error al subir imagen",
        text:
          error.response?.data?.error?.message ||
          "No se pudo subir la imagen a Cloudinary.",
      });
    } finally {
      setSubiendo(false);
    }
  };

  // ==========================================================
  // 4️⃣ Enviar producto al backend (con garantía incluida)
  // ==========================================================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!producto.imagen) {
      Swal.fire({
        icon: "warning",
        title: "Falta la imagen",
        text: "Por favor, sube una imagen antes de guardar el producto.",
      });
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem("access");
      const headers = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      };

      await axios.post(`${API_URL}/api/productos/`, producto, {
        headers,
      });

      Swal.fire({
        icon: "success",
        title: "Producto registrado",
        text: "✅ El producto fue registrado correctamente.",
        showConfirmButton: false,
        timer: 1800,
      });

      setTimeout(() => navigate("/admin/productos/listar"), 1800);
    } catch (error) {
      console.error(
        "❌ Error al registrar producto:",
        error.response?.data || error
      );

      Swal.fire({
        icon: "error",
        title: "Error al registrar",
        text:
          error.response?.data?.detail ||
          "Ocurrió un error al registrar el producto.",
      });
    } finally {
      setLoading(false);
    }
  };

  // ==========================================================
  // 5️⃣ Renderizado
  // ==========================================================
  return (
    <section className="bg-[#0f172a] text-gray-100 p-8 rounded-2xl border border-gray-700 shadow-lg">
      <h1 className="text-3xl font-bold text-accent mb-3">
        Registrar Producto
      </h1>
      <p className="text-gray-400 mb-6">
        Completa los datos para añadir un nuevo producto al inventario.
      </p>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#1e293b] border border-gray-700 rounded-xl p-6"
      >
        {/* Nombre */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Nombre
          </label>
          <input
            type="text"
            name="nombre"
            value={producto.nombre}
            onChange={handleChange}
            required
            className="w-full p-2 bg-[#0f172a] border border-gray-600 rounded-md text-gray-100 focus:ring-2 focus:ring-accent"
          />
        </div>

        {/* Precio */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Precio ($)
          </label>
          <input
            type="number"
            name="precio"
            value={producto.precio}
            onChange={handleChange}
            required
            min="0"
            className="w-full p-2 bg-[#0f172a] border border-gray-600 rounded-md text-gray-100 focus:ring-2 focus:ring-accent"
          />
        </div>

        {/* Stock */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Stock
          </label>
          <input
            type="number"
            name="stock"
            value={producto.stock}
            onChange={handleChange}
            required
            min="0"
            className="w-full p-2 bg-[#0f172a] border border-gray-600 rounded-md text-gray-100 focus:ring-2 focus:ring-accent"
          />
        </div>

        {/* Marca */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Marca
          </label>
          <select
            name="marca"
            value={producto.marca}
            onChange={handleChange}
            required
            className="w-full p-2 bg-[#0f172a] border border-gray-600 rounded-md text-gray-100"
          >
            <option value="">Seleccionar marca</option>
            {marcas.map((m) => (
              <option key={m.id} value={m.id}>
                {m.nombre}
              </option>
            ))}
          </select>
        </div>

        {/* Categoría */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Categoría
          </label>
          <select
            name="categoria"
            value={producto.categoria}
            onChange={handleChange}
            required
            className="w-full p-2 bg-[#0f172a] border border-gray-600 rounded-md text-gray-100"
          >
            <option value="">Seleccionar categoría</option>
            {categorias.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nombre}
              </option>
            ))}
          </select>
        </div>

        {/* Garantía (en meses) */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Duración de la Garantía (meses)
          </label>
          <input
            type="number"
            name="garantia"
            value={producto.garantia}
            onChange={handleChange}
            required
            min="1"
            className="w-full p-2 bg-[#0f172a] border border-gray-600 rounded-md text-gray-100"
          />
        </div>

        {/* Descripción */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Descripción
          </label>
          <textarea
            name="descripcion"
            value={producto.descripcion}
            onChange={handleChange}
            rows="3"
            className="w-full p-2 bg-[#0f172a] border border-gray-600 rounded-md text-gray-100 focus:ring-2 focus:ring-accent"
          />
        </div>

        {/* Imagen */}
        <div className="md:col-span-2 flex flex-col items-center">
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Imagen del producto
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="text-sm text-gray-400"
          />

          {subiendo && (
            <div className="w-full mt-4">
              <div className="bg-gray-700 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-blue-500 h-3 transition-all duration-200"
                  style={{ width: `${uploadProgress}%` }}
                ></div>
              </div>
              <p className="text-center text-sm text-gray-400 mt-1">
                {uploadProgress < 100
                  ? `Subiendo... ${uploadProgress}%`
                  : "Procesando imagen..."}
              </p>
            </div>
          )}

          {imagenPreview && (
            <img
              src={imagenPreview}
              alt="Vista previa"
              className="w-32 h-32 object-cover mt-4 rounded-lg border border-gray-600 shadow-md"
            />
          )}
        </div>

        {/* Botón Guardar */}
        <div className="md:col-span-2 flex justify-end mt-6">
          <button
            type="submit"
            disabled={loading || subiendo}
            className={`bg-accent hover:bg-blue-500 text-white px-6 py-2 rounded-md transition ${
              loading || subiendo ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {loading ? "Guardando..." : "Guardar Producto"}
          </button>
        </div>
      </form>
    </section>
  );
};
