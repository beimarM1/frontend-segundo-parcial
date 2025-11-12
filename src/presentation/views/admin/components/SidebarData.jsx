// src/features/dashboard/components/SidebarData.jsx
import {
  FaUser,
  FaUsersCog,
  FaBox,
  FaTags,
  FaChartLine,
  FaCogs,
  FaBell,
  FaTools,
  FaShoppingCart,
  FaClipboardList,
  FaMicrophoneAlt,
  FaChartBar,
  FaChartPie,
} from "react-icons/fa";

export const sections = [
  // ================== DASHBOARD ==================
  {
    key: "dashboard",
    icon: <FaChartLine />,
    title: "Dashboard",
    items: [
      { label: "Predicción de Ventas", to: "/admin/predicciones" }, // Ruta para predicciones
      { label: "Ventas Históricas", to: "/admin/ventas-historico-predicciones" }, // Ruta para ventas históricas
      // Otros elementos relacionados al Dashboard pueden ir aquí
    ],
  },

  // ================== ROLES Y PERMISOS ==================
  {
    key: "roles",
    icon: <FaUsersCog />,
    title: "Roles y Permisos",
    items: [
      { label: "Gestión de Roles", to: "/admin/roles" },
      { label: "Gestión de Permisos", to: "/admin/permisos" },
      { label: "Gestión de Módulos", to: "/admin/modulos" },
    ],
  },

  // ================== USUARIOS ==================
  {
    key: "usuarios",
    icon: <FaUser />,
    title: "Gestion de Usuarios",
    items: [
      { label: "Lista de Usuarios", to: "/admin/usuarios/lista" },
      { label: "Registrar Usuario", to: "/admin/usuarios/registrar" },
      { label: "Clientes", to: "/admin/usuarios/clientes" },
      { label: "Técnicos", to: "/admin/usuarios/tecnicos" },
    ],
  },

  // ================== PRODUCTOS ==================
  {
    key: "productos",
    icon: <FaBox />,
    title: "Gestion de Productos",
    items: [
      { label: "Productos", to: "/admin/productos/listar" },
      { label: "Categorías", to: "/admin/productos/listar-categorias" },
      { label: "Marcas", to: "/admin/productos/listar-marcas" },
    ],
  },

  // ================== VENTAS ==================
  {
    key: "ventas",
    icon: <FaShoppingCart />,
    title: "Gestión de Ventas",
    items: [
      { label: "Listar Ventas", to: "/admin/ventas/listar" },
      { label: "Historial de Ventas", to: "/admin/ventas/historial" },
    ],
  },

  // ================== BITÁCORA ==================
  {
    key: "bitacora",
    icon: <FaClipboardList />,
    title: "Bitácora",
    items: [{ label: "Ver registros", to: "/admin/bitacora" }],
  },

  // ================== NOTIFICACIONES ==================
  {
    key: "notificaciones",
    icon: <FaBell />,
    title: "Gestion de Notificaciones",
    items: [
      { label: "Mensajes del Sistema", to: "/admin/notificaciones/mensajes" },
      { label: "Alertas Críticas", to: "/admin/notificaciones/alertas" },
    ],
  },

  // ================== MANTENIMIENTO ==================
  {
    key: "mantenimiento",
    icon: <FaTools />,
    title: "Gestion de Mantenimiento",
    items: [
      { label: "Respaldo de Datos", to: "/admin/mantenimiento/respaldo" },
      {
        label: "Diagnóstico del Sistema",
        to: "/admin/mantenimiento/diagnostico",
      },
    ],
  },

  // ================== REPORTES ==================
  {
    key: "reportes",
    icon: <FaChartLine />,
    title: "Gestión de Reportes",
    items: [
      {
        label: "📊 Reportes Dinámicos (IA)",
        to: "/admin/reportes/dinamicos",
      },
      {
        label: "🧾 Reportes Estáticos",
        to: "/admin/reportes/estaticos",
      },
      {
        label: "🎙️ Reportes por Voz",
        to: "/admin/reportes/voz",
      },

      {
        label: "🕓 Historial de Reportes",
        to: "/admin/reportes/historial",
      },
    ],
  },
];

// ================== MARCA SUPERIOR ==================
export const BRAND = "SmartSales365";
