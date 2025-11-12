import { NavLink, useNavigate } from "react-router-dom";
import { FaSignOutAlt } from "react-icons/fa";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion"; // 🌀 Animaciones suaves
import { sections, BRAND } from "../components/SidebarData";

export const Sidebar = () => {
  const navigate = useNavigate();
  const [openSection, setOpenSection] = useState(null);

  const handleLogout = () => {
    // 🧹 Limpiar todo lo relacionado con el usuario
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("user");
    sessionStorage.clear();

    // 🔄 Redirigir al login
    navigate("/login");
  };

  return (
    <aside className="min-h-screen w-72 bg-[#0f172a] border-r border-gray-700 text-gray-100 flex flex-col shadow-xl">
      {/* 🔹 Header */}
      <div className="p-6 border-b border-gray-700">
        <h1 className="text-2xl font-bold text-accent tracking-wide">
          {BRAND}
        </h1>
      </div>

      {/* 🔸 Menú principal */}
      <nav className="flex-1 overflow-y-auto px-3 py-6 space-y-3">
        {sections.map((sec) => {
          const isOpen = openSection === sec.key;
          return (
            <div key={sec.key}>
              {/* Botón de sección */}
              <button
                onClick={() => setOpenSection(isOpen ? null : sec.key)}
                className={`flex items-center justify-between w-full px-3 py-2 rounded-lg hover:bg-[#1e293b] transition-all duration-200`}
              >
                <span className="flex items-center gap-3 text-sm font-medium">
                  {sec.icon}
                  {sec.title}
                </span>
                <motion.span
                  animate={{ rotate: isOpen ? 90 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-gray-400 text-xs"
                >
                  ▶
                </motion.span>
              </button>

              {/* Contenido colapsable con animación */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    key="content"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="ml-8 mt-1 space-y-1 border-l border-gray-700 pl-3"
                  >
                    {sec.items.map((it) => (
                      <NavLink
                        key={it.to}
                        to={it.to}
                        className={({ isActive }) =>
                          `block px-3 py-1.5 text-sm rounded-md transition-colors duration-200 ${
                            isActive
                              ? "text-accent bg-[#1e293b]"
                              : "text-gray-400 hover:text-accent"
                          }`
                        }
                      >
                        {it.label}
                      </NavLink>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}

        {/* 🔴 Logout */}
        <div className="mt-6 pt-4 border-t border-gray-700">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2 bg-red-600 hover:bg-red-500 text-white rounded-md text-sm font-medium transition"
          >
            <FaSignOutAlt /> Cerrar sesión
          </button>
        </div>
      </nav>

      {/* 🔻 Footer */}
      <div className="p-4 text-center text-xs text-gray-500 border-t border-gray-700">
        © {new Date().getFullYear()} {BRAND}
      </div>
    </aside>
  );
};
