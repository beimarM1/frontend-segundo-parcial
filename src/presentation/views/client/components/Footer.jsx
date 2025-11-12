import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";

export const Footer = () => {
  return (
    <footer className="bg-secondary text-textMuted border-t border-gray-800">
      <div className="container mx-auto py-14 px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h2 className="text-accent text-2xl font-bold mb-3">SmartSales365</h2>
          <p className="text-sm leading-relaxed text-textMuted">
            Solución integral de e-commerce con IA, optimización de ventas y análisis avanzado.
          </p>
        </div>

        <div>
          <h3 className="text-textMain text-lg font-semibold mb-3">Navegación</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-accent transition-all">Inicio</Link></li>
            <li><Link to="/products" className="hover:text-accent transition-all">Productos</Link></li>
            <li><Link to="/offers" className="hover:text-accent transition-all">Ofertas</Link></li>
            <li><Link to="/contact" className="hover:text-accent transition-all">Contacto</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-textMain text-lg font-semibold mb-3">Síguenos</h3>
          <div className="flex gap-5 text-textMuted">
            <a href="#" className="hover:text-accent"><FaFacebook size={20} /></a>
            <a href="#" className="hover:text-accent"><FaInstagram size={20} /></a>
            <a href="#" className="hover:text-accent"><FaLinkedin size={20} /></a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 py-5 text-center text-sm text-textMuted">
        © {new Date().getFullYear()} SmartSales365 — Todos los derechos reservados.
      </div>
    </footer>
  );
};
