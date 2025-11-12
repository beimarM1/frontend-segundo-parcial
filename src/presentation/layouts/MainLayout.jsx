import { Outlet } from "react-router-dom";
import { Navbar } from "../../presentation/views/client/components/Navbar";
import { Footer } from "../../presentation/views/client/components/Footer";

export const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-primary text-textLight font-sans">
      {/* 🌑 Navbar superior */}
      <Navbar />

      {/* 📦 Contenido dinámico */}
      <main className="flex-1 px-6 py-8 container mx-auto">
        <Outlet />
      </main>

      {/* ⚙️ Footer global */}
      <Footer />
    </div>
  );
};
