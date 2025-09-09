import { motion } from "framer-motion";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { FaSignOutAlt, FaKey } from "react-icons/fa";
import axios from "axios";
import { menuConfig } from "../utils/menu.config";
import NotificationBell from "../features/notification/components/Noticationbell.component";

export default function AdminDashboardLayout() {
  const navigate = useNavigate();
  const navItems = menuConfig.Admin;

  const handleLogout = async () => {
    try {
      await axios.post(
        "http://localhost:1551/api/users/logout",
        {},
        { withCredentials: true }
      );

      localStorage.removeItem("role");
      alert("✅ Logged out successfully");
      navigate("/login");
    } catch (err) {
      console.error("Logout error:", err);
      alert("❌ Logout failed!");
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-950">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -220 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.4 }}
        className="w-64 bg-gradient-to-b from-blue-700 to-blue-900 text-white fixed h-full shadow-xl flex flex-col justify-between rounded-r-2xl"
      >
        {/* Header */}
        <div>
          <h2 className="text-2xl font-extrabold p-5 border-b border-blue-500 text-center tracking-wide">
            ⚡ Admin Panel
          </h2>

          {/* Navigation Links */}
          <nav className="mt-6 flex flex-col gap-2 px-3">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white shadow-md scale-[1.02]"
                      : "text-gray-200 hover:bg-blue-600 hover:text-white"
                  }`
                }
              >
                {item.icon && <item.icon className="text-lg" />}
                {item.name}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Footer Section */}
        <div className="p-4 space-y-3">
          {/* Change Password */}
          <button
            onClick={() => navigate("/admin/change-password")}
            className="flex items-center gap-2 w-full justify-center py-3 rounded-xl font-semibold bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 transition"
          >
            <FaKey /> Change Password
          </button>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 w-full justify-center py-3 rounded-xl font-semibold bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 transition"
          >
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </motion.aside>

      {/* Main Section */}
      <div className="flex-1 ml-64 flex flex-col">
        {/* 🔝 Top Navbar */}
        <header className="flex justify-end items-center bg-white dark:bg-gray-900 shadow px-6 py-3">
          <NotificationBell /> {/* ✅ Bell in top-right */}
        </header>

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
