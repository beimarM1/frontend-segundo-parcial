import { useState } from "react";

export const RegistrarCategoriaPage = () => {
  const [categoria, setCategoria] = useState({ nombre: "", descripcion: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCategoria({ ...categoria, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Categoría registrada:\n${JSON.stringify(categoria, null, 2)}`);
    setCategoria({ nombre: "", descripcion: "" });
  };

  return (
    <section className="bg-[#0f172a] text-gray-100 p-8 rounded-2xl border border-gray-700 shadow-lg">
      <h1 className="text-3xl font-bold text-accent mb-3">Registrar Categoría</h1>
      <p className="text-gray-400 mb-6">
        Agrega una nueva categoría de productos.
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
            placeholder="Ej. Electrónica"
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
            placeholder="Ej. Artículos tecnológicos"
          />
        </div>

        <div className="md:col-span-2 flex justify-end mt-6">
          <button
            type="submit"
            className="bg-accent hover:bg-blue-500 text-white px-6 py-2 rounded-md transition"
          >
            Guardar categoría
          </button>
        </div>
      </form>
    </section>
  );
};
