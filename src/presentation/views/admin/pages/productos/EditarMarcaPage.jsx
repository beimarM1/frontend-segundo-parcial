import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

export const EditarMarcaPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [marca, setMarca] = useState({ nombre: "" });

  useEffect(() => {
    const marcasDemo = {
      1: { nombre: "Apple" },
      2: { nombre: "Samsung" },
    };
    if (marcasDemo[id]) setMarca(marcasDemo[id]);
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Marca actualizada:\n${JSON.stringify(marca, null, 2)}`);
    navigate("/admin/productos/listar-marcas");
  };

  return (
    <section className="bg-[#0f172a] text-gray-100 p-8 rounded-2xl border border-gray-700 shadow-lg">
      <h1 className="text-3xl font-bold text-accent mb-3">Editar Marca #{id}</h1>
      <p className="text-gray-400 mb-6">
        Modifica el nombre de la marca seleccionada.
      </p>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-6 bg-[#1e293b] border border-gray-700 rounded-xl p-6"
      >
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Nombre
          </label>
          <input
            type="text"
            name="nombre"
            value={marca.nombre}
            onChange={(e) => setMarca({ nombre: e.target.value })}
            required
            className="w-full p-2 bg-[#0f172a] border border-gray-600 rounded-md text-gray-100 focus:ring-2 focus:ring-accent"
          />
        </div>

        <div className="flex justify-end mt-6">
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
