import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

export const EditarCategoriaPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Simulación de datos iniciales (luego se reemplaza por API real)
  const [categoria, setCategoria] = useState({ nombre: "", descripcion: "" });

  useEffect(() => {
    // Cargar los datos iniciales (simulados)
    const categoriaDemo = {
      1: { nombre: "Smartphones", descripcion: "Teléfonos móviles y accesorios" },
      2: { nombre: "Laptops", descripcion: "Equipos portátiles" },
    };
    if (categoriaDemo[id]) setCategoria(categoriaDemo[id]);
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCategoria({ ...categoria, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Categoría actualizada:\n${JSON.stringify(categoria, null, 2)}`);
    navigate("/admin/productos/listar-categorias");
  };

  return (
    <section className="bg-[#0f172a] text-gray-100 p-8 rounded-2xl border border-gray-700 shadow-lg">
      <h1 className="text-3xl font-bold text-accent mb-3">
        Editar Categoría #{id}
      </h1>
      <p className="text-gray-400 mb-6">
        Modifica la información de la categoría seleccionada.
      </p>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#1e293b] border border-gray-700 rounded-xl p-6"
      >
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Nombre
          </label>
          <input
            type="text"
            name="nombre"
            value={categoria.nombre}
            onChange={handleChange}
            required
            className="w-full p-2 bg-[#0f172a] border border-gray-600 rounded-md text-gray-100 focus:ring-2 focus:ring-accent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Descripción
          </label>
          <input
            type="text"
            name="descripcion"
            value={categoria.descripcion}
            onChange={handleChange}
            className="w-full p-2 bg-[#0f172a] border border-gray-600 rounded-md text-gray-100 focus:ring-2 focus:ring-accent"
          />
        </div>

        <div className="md:col-span-2 flex justify-end mt-6">
          <button
            type="submit"
            className="bg-accent hover:bg-blue-500 text-white px-6 py-2 rounded-md transition"
          >
            Guardar cambios
          </button>
        </div>
      </form>
    </section>
  );
};
