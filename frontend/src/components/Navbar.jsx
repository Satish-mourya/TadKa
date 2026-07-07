import { Link, useNavigate } from "react-router-dom";
import { FiShoppingBag, FiUser, FiMenu, FiX } from "react-icons/fi";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/");
  };

  const navLinks = [
    { label: "Menu", to: "/menu" },
    { label: "Orders", to: "/orders" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur border-b border-charcoal/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="font-display text-2xl font-semibold tracking-tight text-charcoal">
          Tadka<span className="text-chili">.</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 font-body text-sm font-medium text-charcoal/80">
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to} className="hover:text-chili transition-colors">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-5">
          <Link to="/cart" className="relative text-charcoal hover:text-chili transition-colors">
            <FiShoppingBag size={22} />
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-chili text-cream text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </Link>

          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-charcoal/80">Hi, {user.name.split(" ")[0]}</span>
              <button
                onClick={handleLogout}
                className="text-sm font-semibold px-4 py-2 rounded-card bg-charcoal text-cream hover:bg-charcoal-light transition-colors"
              >
                Log out
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-card bg-chili text-cream hover:bg-chili-dark transition-colors"
            >
              <FiUser size={16} /> Log in
            </Link>
          )}
        </div>

        <button className="md:hidden text-charcoal" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-charcoal/10 bg-cream px-5 py-4 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className="block font-medium text-charcoal/80 hover:text-chili"
            >
              {link.label}
            </Link>
          ))}
          <Link to="/cart" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 font-medium text-charcoal/80">
            <FiShoppingBag size={18} /> Cart {itemCount > 0 && `(${itemCount})`}
          </Link>
          {user ? (
            <button onClick={handleLogout} className="w-full text-left font-semibold text-chili">
              Log out
            </button>
          ) : (
            <Link to="/login" onClick={() => setMenuOpen(false)} className="block font-semibold text-chili">
              Log in
            </Link>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
