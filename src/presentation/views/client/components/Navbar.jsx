import { Link, NavLink, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaUser } from "react-icons/fa";
import { LogoutButton } from "../../admin/components/LogoutButton";
import { useCart } from "../../../context/CardContext";


export const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const isLoggedIn = !!user;
  const { cart } = useCart();
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  const links = [
    { name: "Inicio", path: "/" },
    { name: "Productos", path: "/products" },
    { name: "Ofertas", path: "/offers" },
    { name: "Contacto", path: "/contact" },
  ];

  return (
    <header className="bg-secondary text-textMain shadow-soft sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        <Link to="/" className="text-accent text-2xl font-bold tracking-tight">
          SmartSales365
        </Link>

        <nav className="hidden md:flex gap-8 font-medium text-textMuted">
          {links.map((link, i) => (
            <NavLink
              key={i}
              to={link.path}
              className={({ isActive }) =>
                isActive
                  ? "text-accent font-semibold"
                  : "hover:text-accent transition-all"
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-5 text-textMain">
          {!isLoggedIn ? (
            <Link to="/login" className="hover:text-accent flex items-center gap-1">
              <FaUser size={18} /> Iniciar sesión
            </Link>
          ) : (
            <>
              <span className="text-sm text-accent font-medium">
                👋 {user.username}
              </span>
              <LogoutButton />
            </>
          )}

          <Link to="/cart" className="hover:text-accent relative">
            <FaShoppingCart size={18} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-highlight text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
};
