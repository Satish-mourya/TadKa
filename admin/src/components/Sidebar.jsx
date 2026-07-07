import { NavLink, useNavigate } from "react-router-dom";
import { FiGrid, FiPlusCircle, FiList, FiShoppingBag, FiLogOut } from "react-icons/fi";
import { useAdminAuth } from "../context/AdminAuthContext";

const links = [
  { to: "/", label: "Dashboard", icon: FiGrid },
  { to: "/food", label: "Manage Food", icon: FiList },
  { to: "/food/add", label: "Add Food", icon: FiPlusCircle },
  { to: "/orders", label: "Orders", icon: FiShoppingBag },
];

const Sidebar = () => {
  const { admin, logout } = useAdminAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="w-64 bg-ink text-white/90 flex flex-col h-screen sticky top-0 shrink-0">
      <div className="px-6 py-6 border-b border-white/10">
        <h1 className="font-display text-xl font-semibold text-white">Tadka Admin</h1>
        <p className="text-xs text-white/40 mt-0.5">{admin?.email}</p>
      </div>

      <nav className="flex-1 px-3 py-5 space-y-1">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-card text-sm font-medium transition-colors ${
                isActive ? "bg-accent text-white" : "text-white/60 hover:bg-white/5 hover:text-white"
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="px-3 py-5 border-t border-white/10">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 w-full rounded-card text-sm font-medium text-white/60 hover:bg-white/5 hover:text-white transition-colors"
        >
          <FiLogOut size={18} />
          Log out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
