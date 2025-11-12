// src/presentation/routes/AppRouter.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MainLayout } from "../../layouts/MainLayout";

// Vistas del cliente
import { HomePage } from "../client/HomePage";
import { ProductListPage } from "../client/ProductListPage";
import { ProductDetailPage } from "../client/ProductDetailPage";
import { CartPage } from "../client/CartPage";
import { CheckoutPage } from "../client/CheckoutPage";
import { OrdersPage } from "../client/OrdersPage";
import { ProfilePage } from "../client/ProfilePage";
import { ModulosPage } from "../admin/pages/ModulosPage";

//vistas del administrador
import { AdminLayout } from "../../layouts/AdminLayout";
import { DashboardPage } from "../admin/components/DashboardPage";
import { ProductsPage } from "../admin/components/ProductsPage";
import { UsersPage } from "../admin/components/UsersPage";
import { ReportsPage } from "../admin/components/ReportsPage";
import { RolesPage } from "../admin/pages/RolesPage";
import { PermisosPage } from "../admin/pages/PermisosPage";
import { UsuariosListaPage } from "../admin/pages/UsuariosListaPage";
import { UsuariosRegistrarPage } from "../admin/pages/UsuariosRegistrarPage";
import { ClientesPage } from "../admin/pages/ClientesPage";
import { TecnicosPage } from "../admin/pages/TecnicosPage";

import { RegistrarCategoriaPage } from "../admin/pages/productos/RegistrarCategoriaPage";
import { ListarCategoriasPage } from "../admin/pages/productos/ListarCategoriasPage";
import { RegistrarMarcaPage } from "../admin/pages/productos/RegistrarMarcaPage";
import { ListarMarcasPage } from "../admin/pages/productos/ListarMarcasPage";

import { RegistrarProductoPage } from "../admin/pages/productos/RegistrarProductoPage";
import { ListarProductosPage } from "../admin/pages/productos/ListarProductosPage";
import { EditarCategoriaPage } from "../admin/pages/productos/EditarCategoriaPage";
import { EditarMarcaPage } from "../admin/pages/productos/EditarMarcaPage";
import { EditarProductoPage } from "../admin/pages/productos/EditarProductoPage";
import { BitacoraPage } from "../admin/pages/bitacora/BitacoraPage";
import { ListarVentasPage } from "../admin/pages/ventas/ListarVentasPage";
import { DetalleVentaPage } from "../admin/pages/ventas/DetalleVentaPage";

// 📊 Reportes
import  ReportesDinamicos from "../admin/pages/reportes/ReportesDinamicos";
import  ReportesEstaticos  from "../admin/pages/reportes/ReportesEstaticos";
import  ReportesAudio  from "../admin/pages/reportes/ReportesAudio";
import  ReportesHistorial  from "../admin/pages/reportes/ReportesHistorial";
import  ReportesVoz  from "../admin/pages/reportes/ReportesVoz";
import Reportes from "../admin/pages/reportes/Reportes";




import { VentasHistoricasChart } from "../admin/pages/reportes/VentasHistoricasChart";
import { PrediccionesVentasChart } from "../admin/pages/reportes/PrediccionesVentasChart";
import VentasHistoricoYPrediccionesChart  from "../admin/pages/reportes/VentasHistoricasPredicciones";



// Autenticación
import { LoginPage } from "../auth/LoginPage";
import { RegisterPage } from "../auth/RegisterPage";

// Componentes extra
import { DiscountProducts } from "../client/components/DiscountProducts";

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* 🌐 Rutas públicas (Cliente) */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="products" element={<ProductListPage />} />
          <Route path="product/:id" element={<ProductDetailPage />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="checkout" element={<CheckoutPage />} />
          <Route path="orders" element={<OrdersPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
          <Route path="offers" element={<DiscountProducts />} />
        </Route>

        {/* 🔒 Layout protegido (Admin) */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="reports" element={<ReportsPage />} />
          <Route path="/admin/roles" element={<RolesPage />} />
          <Route path="permisos" element={<PermisosPage />} />
          <Route path="modulos" element={<ModulosPage />} />
          <Route path="usuarios/lista" element={<UsuariosListaPage />} />
          <Route
            path="usuarios/registrar"
            element={<UsuariosRegistrarPage />}
          />
          <Route
            path="usuarios/registrar"
            element={<UsuariosRegistrarPage />}
          />
          <Route path="usuarios/clientes" element={<ClientesPage />} />
          <Route path="usuarios/tecnicos" element={<TecnicosPage />} />
          <Route
            path="productos/registrar-categoria"
            element={<RegistrarCategoriaPage />}
          />
          <Route
            path="productos/listar-categorias"
            element={<ListarCategoriasPage />}
          />
          <Route
            path="productos/registrar-marca"
            element={<RegistrarMarcaPage />}
          />
          <Route
            path="productos/listar-marcas"
            element={<ListarMarcasPage />}
          />
          <Route
            path="productos/registrar"
            element={<RegistrarProductoPage />}
          />
          <Route path="productos/listar" element={<ListarProductosPage />} />
          <Route
            path="productos/editar-categoria/:id"
            element={<EditarCategoriaPage />}
          />
          <Route
            path="productos/editar-marca/:id"
            element={<EditarMarcaPage />}
          />
          <Route path="productos/editar/:id" element={<EditarProductoPage />} />
          <Route path="bitacora" element={<BitacoraPage />} />
          <Route path="ventas/listar" element={<ListarVentasPage />} />
          <Route path="ventas/detalle/:id" element={<DetalleVentaPage />} />

          {/* ================== REPORTES ================== */}
          <Route path="reportes/dinamicos" element={<ReportesDinamicos />} />
          <Route path="reportes/estaticos" element={<ReportesEstaticos />} />
          <Route path="reportes/voz" element={<ReportesVoz />} />
          <Route path="reportes/audio" element={<ReportesAudio />} />
          <Route path="reportes/historial" element={<ReportesHistorial />} />
          <Route path="reportes" element={<Reportes />} />
          <Route path="ventas-historicas" element={<VentasHistoricasChart />} />
          <Route path="predicciones" element={<PrediccionesVentasChart />} />
          <Route path="ventas-historico-predicciones" element={<VentasHistoricoYPrediccionesChart />} />
    {/*      <Route path="/ventas" element={<VentasHistoricoYPrediccionesChart />} />*/}

        </Route>

        {/* 🚫 Página no encontrada */}
        <Route
          path="*"
          element={
            <h2 className="text-center mt-10 text-gray-600">
              404 | Página no encontrada
            </h2>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};
