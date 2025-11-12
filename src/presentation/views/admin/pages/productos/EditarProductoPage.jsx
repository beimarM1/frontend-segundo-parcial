import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

export const EditarProductoPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Datos simulados (luego vendrán desde la API)
  const productosDemo = {
    1: {
      nombre: "iPhone 15 Pro",
      descripcion: "Teléfono de alta gama con chip A17",
      precio: 1200,
      stock: 5,
      marca: "Apple",
      categoria: "Smartphones",
      imagen:
        "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-pro-max-finish-select-202309-6-7inch-titanium?wid=5120&hei=2880&fmt=p-jpg&qlt=80&.v=1692829577719",
    },
  };

  const [producto, setProducto] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    stock: "",
    marca: "",
    categoria: "",
    imagen: "",
  });

  useEffect(() => {
    if (productosDemo[id]) setProducto(productosDemo[id]);
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProducto({ ...producto, [name]: value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProducto({ ...producto, imagen: imageUrl });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Producto actualizado:\n${JSON.stringify(producto, null, 2)}`);
    navigate("/admin/productos/listar");
  };

  return (
    <section className="bg-[#0f172a] text-gray-100 p-8 rounded-2xl border border-gray-700 shadow-lg">
      <h1 className="text-3xl font-bold text-accent mb-3">
        Editar Producto #{id}
      </h1>
      <p className="text-gray-400 mb-6">
        Actualiza los detalles del producto seleccionado.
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
            min="0"
            required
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
            className="w-full p-2 bg-[#0f172a] border border-gray-600 rounded-md text-gray-100 focus:ring-2 focus:ring-accent"
          >
            <option value="">Seleccionar</option>
            <option value="Apple">Apple</option>
            <option value="Samsung">Samsung</option>
            <option value="Xiaomi">Xiaomi</option>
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
            className="w-full p-2 bg-[#0f172a] border border-gray-600 rounded-md text-gray-100 focus:ring-2 focus:ring-accent"
          >
            <option value="">Seleccionar</option>
            <option value="Smartphones">Smartphones</option>
            <option value="Laptops">Laptops</option>
            <option value="Accesorios">Accesorios</option>
          </select>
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
        <div className="md:col-span-2 flex flex-col items-center mt-4">
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Imagen del producto
          </label>
          <div className="flex items-center gap-4">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="text-sm text-gray-400"
            />
            {producto.imagen && (
              <img
                src={producto.imagen}
                alt="Vista previa"
                className="w-32 h-32 object-cover rounded-lg border border-gray-600 shadow-md"
              />
            )}
          </div>
        </div>

        {/* Botón Guardar */}
        <div className="md:col-span-2 flex justify-end mt-6">
          <button
            type="submit"
            className="bg-accent hover:bg-blue-500 text-white px-6 py-2 rounded-md transition"
          >
            Guardar Cambios
          </button>
        </div>
      </form>
    </section>
  );
};
