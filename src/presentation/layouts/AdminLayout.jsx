import { Outlet } from "react-router-dom";
import { Sidebar } from "../views/admin/components/Sidebar";

export const AdminLayout = () => {
  return (
    <div className="min-h-screen w-full flex bg-[#0f172a] text-gray-100 font-sans">
      {/* 🧭 Sidebar de navegación */}
      <Sidebar />

      {/* 🧩 Contenido principal */}
      <main className="flex-1 p-6 overflow-y-auto bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a]">
        <div
          className="min-h-[calc(100vh-3rem)] rounded-2xl p-6 
                     bg-[#1e293b]/70 border border-gray-700
                     shadow-[0_0_25px_rgba(0,168,255,0.15)] 
                     transition-all duration-300"
        >
          <Outlet />
        </div>
      </main>
    </div>
  );
};
