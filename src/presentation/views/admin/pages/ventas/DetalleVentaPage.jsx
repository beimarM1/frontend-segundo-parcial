import { useLocation } from "react-router-dom";

export const DetalleVentaPage = () => {
  const { state } = useLocation();
  const venta = state?.venta;

  if (!venta) return <p>No se encontró información de la venta.</p>;

  return (
    <section className="bg-[#0f172a] text-gray-100 p-8 rounded-2xl border border-gray-700 shadow-lg">
      <h2 className="text-2xl font-bold text-accent mb-4">
        Detalle de Venta #{venta.id}
      </h2>
      <p>Cliente ID: {venta.usuario}</p>
      <p>Fecha: {new Date(venta.fecha).toLocaleString()}</p>
      <p>Total: ${venta.total}</p>
      <p>Estado: {venta.estado}</p>

      <h3 className="text-xl font-semibold mt-6 mb-3">Productos</h3>
      <ul className="space-y-2">
        {venta.detalles.map((d) => (
          <li
            key={d.id}
            className="bg-[#1e293b] p-3 rounded-lg border border-gray-700 flex items-center gap-3"
          >
            <img
              src={d.producto_detalle.imagen}
              alt={d.producto_detalle.nombre}
              className="w-16 h-16 object-cover rounded-lg"
            />
            <div>
              <p className="font-semibold">{d.producto_detalle.nombre}</p>
              <p className="text-sm text-gray-400">
                Cantidad: {d.cantidad} | Precio: ${d.precio_unitario}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};
