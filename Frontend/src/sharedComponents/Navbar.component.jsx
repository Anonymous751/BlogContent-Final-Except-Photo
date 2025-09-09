import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { menuConfig } from "../utils/menu.config"; 
import { FaChevronDown, FaSignOutAlt } from "react-icons/fa";
import { motion } from "framer-motion";
import { useAuth } from "../context/auth.context";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const navigate = useNavigate();

  const { user, logout } = useAuth();
  const isGuest = !user;
  const role = user?.role || "Guest";
  const roleLinks = !isGuest ? menuConfig[role] || [] : [];

  const fixedLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about-page" },
    { name: "Services", path: "/service-page" },
    { name: "Contact", path: "/contact-page" },
  ];

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="bg-gradient-to-r from-indigo-700 to-purple-700 shadow-md fixed w-full z-50 p-2">
      <div className="container mx-auto px-4 md:px-10 py-3 flex items-center justify-between text-sm">
        {/* Logo */}
        <div className="text-lg font-bold text-yellow-300">BlogContent</div>

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-6 items-center font-medium text-white">
          {fixedLinks.map((link) => (
            <li key={link.path}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  `px-2 py-1 transition ${
                    isActive
                      ? "text-yellow-300 border-b-2 border-yellow-300 font-semibold"
                      : "hover:text-pink-300"
                  }`
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Right Side */}
        <div className="hidden md:flex items-center gap-4">
          {isGuest ? (
            <div
              className="relative"
              onMouseEnter={() => setAccountOpen(true)}
              onMouseLeave={() => setAccountOpen(false)}
            >
              <button className="flex items-center gap-1 bg-white text-indigo-700 px-3 py-2 rounded-md font-medium hover:bg-yellow-200 transition">
                Account
                <FaChevronDown className="text-xs font-bold" />
              </button>

              {accountOpen && (
                <ul className="absolute right-0 mt-1 bg-white rounded-md shadow-md w-32 py-1 text-xs font-medium text-gray-700">
                  <li>
                    <NavLink
                      to="/login"
                      className="block px-3 py-1 hover:bg-indigo-100"
                    >
                      Login
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/register"
                      className="block px-3 py-1 hover:bg-indigo-100"
                    >
                      Register
                    </NavLink>
                  </li>
                </ul>
              )}
            </div>
          ) : (
            <>
              {roleLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `px-3 py-1 rounded-md transition ${
                      isActive
                        ? "bg-yellow-300 text-indigo-900 font-semibold"
                        : "hover:bg-teal-400 hover:text-indigo-900 text-white"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}

              <button
                onClick={handleLogout}
                className="flex items-center gap-1 px-3 py-1 rounded-md bg-amber-400 hover:bg-amber-500 text-indigo-600 text-xs font-medium transition"
              >
                <FaSignOutAlt /> Logout
              </button>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white"
        >
          ☰
        </button>
      </div>
    </nav>
  );
}
