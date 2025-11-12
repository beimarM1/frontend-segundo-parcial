import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

export const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-r from-secondary to-primary text-textMain py-24 px-8 md:px-16 flex flex-col md:flex-row items-center justify-between overflow-hidden">
      <div className="flex-1 z-10">
        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
          Potencia tus <span className="text-accent">ventas</span> con{" "}
          <span className="text-highlight">SmartSales365</span>
        </h1>
        <p className="text-textMuted text-lg mb-8 max-w-md">
          Plataforma moderna con IA para análisis, gestión y optimización de tus ventas.
        </p>
        <div className="flex gap-4">
          <Link
            to="/products"
            className="bg-accent hover:bg-blue-500 text-white px-6 py-3 rounded-full font-semibold transition-all flex items-center gap-2"
          >
            Explorar productos <FaArrowRight />
          </Link>
          <Link
            to="/about"
            className="border border-accent text-accent hover:bg-accent hover:text-white px-6 py-3 rounded-full transition-all"
          >
            Saber más
          </Link>
        </div>
      </div>

      <div className="flex-1 hidden md:flex justify-end relative">
        <img
          src="https://cdn3d.iconscout.com/3d/premium/thumb/dark-dashboard-8348152-6692412.png"
          alt="Dashboard preview"
          className="w-full max-w-md drop-shadow-[0_0_30px_rgba(0,168,255,0.3)]"
        />
      </div>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,168,255,0.1),transparent)]"></div>
    </section>
  );
};
