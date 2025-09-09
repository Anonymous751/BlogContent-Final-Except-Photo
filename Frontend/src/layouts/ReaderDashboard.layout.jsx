import { motion } from "framer-motion";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { FaSignOutAlt, FaKey } from "react-icons/fa";
import { menuConfig } from "../utils/menu.config";
import axios from "axios";
import NotificationBell from "../features/notification/components/Noticationbell.component";
// import NotificationBell from "../features/notification/components/Noticationbell.component"; // ✅ Import the bell

export default function ReaderDashboardLayout() {
  const navigate = useNavigate();
  const navItems = menuConfig.Reader;

  const handleLogout = async () => {
    try {
      await axios.post(
        "http://localhost:1551/api/users/logout",
        {},
        { withCredentials: true }
      );
      localStorage.removeItem("role");
      localStorage.removeItem("token");
      navigate("/login");
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -200, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-60 bg-gradient-to-b from-green-800 to-green-900 text-white fixed h-full shadow-lg flex flex-col"
      >
        {/* Header */}
        <h2 className="text-lg font-semibold p-4 border-b border-green-700 tracking-wide">
          Reader Panel
        </h2>

        {/* Nav Items */}
        <nav className="mt-4 flex-1 space-y-2 px-3 text-sm">
          {navItems.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 * index }}
            >
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-3 py-2 rounded-md transition-all ${
                    isActive
                      ? "bg-green-700 font-medium"
                      : "hover:bg-green-700/70"
                  }`
                }
              >
                {item.name}
              </NavLink>
            </motion.div>
          ))}

          {/* Change Password */}
          <NavLink
            to="/reader/change-password"
            className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-green-700/70 transition-all"
          >
            <FaKey className="text-xs" />
            Change Password
          </NavLink>
        </nav>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-3 py-2 m-3 bg-red-600 hover:bg-red-700 
                     rounded-md text-sm font-medium transition-all"
        >
          <FaSignOutAlt className="text-xs" /> Logout
        </button>
      </motion.aside>

      {/* Main Section */}
      <div className="flex-1 ml-60 flex flex-col">
        {/* 🔝 Top Navbar */}
        <header className="flex justify-end items-center bg-white shadow px-6 py-3">
          <NotificationBell /> {/* ✅ Bell in top-right */}
        </header>

        {/* Main Content */}
        <main className="flex-1 p-4 overflow-y-auto text-sm">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
