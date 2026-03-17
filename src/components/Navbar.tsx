import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import { BsArrowRightCircle, BsCarFront, BsCart, BsCart2, BsClockHistory, BsHeart, BsPersonCircle } from "react-icons/bs";


const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Order", to: "/products" },
  { label: "History Orders", to: "/history-orders" },
];

interface NavbarProps {
  transparent?: boolean;
  cartCount?: number;
  onCartClick?: () => void;
}

export default function Navbar({
  transparent = false,
  cartCount = 0,
  onCartClick,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  useEffect(() => {
    if (!transparent) return;
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [transparent]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isDark = transparent && !scrolled;

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setDropdownOpen(false);
    navigate("/login");
  };

  const handleOrderNow = () => {
    setMobileOpen(false);
    navigate(user ? "/products" : "/login");
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 max-w-[1600px] mx-auto mt-4 rounded-3xl  ${
        isDark ? "bg-gray-600/50 backdrop-blur-xl py-5" : "bg-white/95 backdrop-blur shadow-md py-3"
      }`}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@300;400;500;600&display=swap');
        .nav-link { position: relative; }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -2px; left: 0;
          width: 0; height: 2px;
          background: white;
          transition: width 0.3s ease;
        }
        .nav-link:hover::after { width: 100%; }
        .badge-pulse { animation: badgePop 0.3s ease; }
        @keyframes badgePop {
          0% { transform: scale(0.8); }
          100% { transform: scale(1); }
        }
        .dropdown-menu {
          transition: opacity 0.2s ease, transform 0.2s ease;
          transform-origin: top right;
        }
        .dropdown-menu.open {
          opacity: 1;
          transform: scale(1) translateY(0);
          pointer-events: auto;
        }
        .dropdown-menu.closed {
          opacity: 0;
          transform: scale(0.95) translateY(-8px);
          pointer-events: none;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

        <Link to="/" className="flex items-center gap-1">
       <img src={logo} alt="Logo" className="w-16" />
          <span
            className={`font-bold text-xl transition-colors ${isDark ? "text-white" : "text-teal-500"}`}
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Freshvegetables
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className={`nav-link text-sm font-medium transition-colors ${
                isDark ? "text-gray-200 hover:text-white" : "text-gray-700 hover:text-teal-500"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">

          {user && onCartClick && (
            <button
              onClick={onCartClick}
              className={`relative flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                isDark
                  ? "bg-white/15 hover:bg-white/25 text-white"
                  : "bg-gray-200 hover:bg-gray-200 text-black"
              }`}
            >
              <BsCart2 /> <span>Cart</span>
              {cartCount > 0 && (
                <span className="badge-pulse absolute -top-1.5 -right-1.5 bg-red-400 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          )}

          {user ? (
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className={`flex items-center gap-2 px-3 py-2 rounded-full transition-all duration-200 ${
                  isDark
                    ? "bg-white/10 hover:bg-white/20 text-white"
                    : "bg-gray-200 hover:bg-gray-200 text-black"
                }`}
              >
                <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                  {user.name?.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm font-medium hidden sm:block">{user.name}</span>
                <svg
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""}`}
                  fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div className={`dropdown-menu ${dropdownOpen ? "open" : "closed"} absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden`}>
                <div className="px-4 py-3 border-b border-gray-50">
                  <p className="text-xs text-gray-400">Masuk sebagai</p>
                  <p className="text-sm font-semibold text-[#1a2e1a] truncate">{user.name}</p>
                </div>

                <div className="py-1.5">
                  <Link
                    to="/favorites"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:bg-[#f0fdf4] hover:text-teal-500 transition-colors"
                  >
                    <span><BsHeart /></span> Favorite
                  </Link>
                </div>
                <div className="py-1.5">
                  <Link
                    to="/profile"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:bg-[#f0fdf4] hover:text-teal-500 transition-colors"
                  >
                    <span><BsPersonCircle /></span> Profil
                  </Link>
                </div>

                <div className="border-t border-gray-50 py-1.5">
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
                  >
                    <span><BsArrowRightCircle /></span> Logout
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all hover:-translate-y-0.5 ${
                isDark
                  ? "bg-white text-teal-500"
                  : "bg-teal-500 text-white hover:shadow-lg hover:shadow-green-100"
              }`}
            >
              Login
            </button>
          )}
        </div>

        <button
          className={`md:hidden text-2xl ${isDark ? "text-white" : "text-teal-500"}`}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-t px-6 py-4 flex flex-col gap-3">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className="text-gray-700 font-medium py-1 hover:text-teal-500"
            >
              {link.label}
            </Link>
          ))}

          <div className="flex flex-col gap-2 mt-2 border-t pt-3">
            {user ? (
              <>
                <div className="flex items-center gap-3 px-1 mb-1">
                  <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white text-sm font-bold">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Masuk sebagai</p>
                    <p className="text-sm font-semibold text-[#1a2e1a]">{user.name}</p>
                  </div>
                </div>

                {onCartClick && (
                  <button
                    onClick={() => { onCartClick(); setMobileOpen(false); }}
                    className="relative flex items-center justify-center gap-2 bg-gray-200 text-black px-4 py-2.5 rounded-full text-sm font-medium"
                  >
                    <BsCart2 />Cart
                    {cartCount > 0 && (
                      <span className="absolute -top-1.5 -right-1.5 bg-green-400 text-teal-500 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                        {cartCount}
                      </span>
                    )}
                  </button>
                )}

                <Link
                  to="/orders"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 bg-gray-100 text-teal-500 px-4 py-2.5 rounded-full text-sm font-medium"
                >
                  📦 Pesanan Saya
                </Link>

                <button
                  onClick={handleLogout}
                  className="w-full bg-red-50 text-red-500 border border-red-100 px-4 py-2.5 rounded-full text-sm font-semibold"
                >
                  🚪 Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => { navigate("/login"); setMobileOpen(false); }}
                  className="w-full bg-teal-500 text-white px-4 py-2.5 rounded-full text-sm font-semibold"
                >
                  Login
                </button>
                <button
                  onClick={handleOrderNow}
                  className="w-full bg-green-600 text-white px-4 py-2.5 rounded-full text-sm font-semibold"
                >
                  Order now
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}