// src/features/notification/pages/NotificationsPage.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { FaBell, FaCheckDouble } from "react-icons/fa";

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token"); // get token

  // Fetch notifications
  const fetchNotifications = async () => {
    if (!token) {
      console.error("No token found. User is unauthorized.");
      setLoading(false);
      return;
    }

    try {
      console.log("Fetching notifications...");
      const res = await axios.get("http://localhost:1551/api/notifications", {
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log("Notifications fetched:", res.data);
      setNotifications(res.data);
    } catch (err) {
      console.error("Error fetching notifications:", err.response || err);
    } finally {
      setLoading(false);
    }
  };

  // Mark all as read
  const markAllRead = async () => {
    if (!token) return;
    try {
      await axios.patch(
        "http://localhost:1551/api/notifications/mark-all-read",
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
      console.log("All notifications marked as read");
    } catch (err) {
      console.error("Error marking all as read:", err.response || err);
    }
  };

  // Mark single notification as read
  const markOneRead = async (id) => {
    if (!token) return;
    try {
      await axios.patch(
        `http://localhost:1551/api/notifications/${id}/read`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNotifications((prev) =>
        prev.map((n) => (n._id === id ? { ...n, read: true } : n))
      );
      console.log(`Notification ${id} marked as read`);
    } catch (err) {
      console.error("Error marking notification as read:", err.response || err);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2">
          <FaBell className="text-yellow-500" /> Notifications
        </h1>
        <button
          onClick={markAllRead}
          className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl shadow transition"
        >
          <FaCheckDouble /> Mark All Read
        </button>
      </div>

      {/* Loading / Empty / List */}
      {loading ? (
        <p className="text-gray-500 text-center">Loading notifications...</p>
      ) : notifications.length === 0 ? (
        <p className="text-gray-500 text-center">No notifications yet 🎉</p>
      ) : (
        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-4"
        >
          {notifications.map((n, index) => (
            <motion.li
              key={n._id}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.05 }}
              className={`p-4 rounded-xl shadow-md border transition cursor-pointer ${
                n.read
                  ? "bg-gray-100 dark:bg-gray-800 border-gray-300 dark:border-gray-700"
                  : "bg-yellow-50 dark:bg-yellow-900/30 border-yellow-400"
              }`}
              onClick={() => markOneRead(n._id)}
            >
              <div className="flex justify-between items-center">
                <p className="text-gray-800 dark:text-gray-200">
                  <span className="font-semibold">
                    {n.actor?.username || "Someone"}
                  </span>{" "}
                  {n.message}
                  {n.blog && (
                    <span className="italic text-indigo-600 dark:text-indigo-400 ml-1">
                      {n.blog.title}
                    </span>
                  )}
                </p>
                {!n.read && (
                  <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                )}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {new Date(n.createdAt).toLocaleString()}
              </p>
            </motion.li>
          ))}
        </motion.ul>
      )}
    </div>
  );
}
