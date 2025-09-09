// src/utils/menu.config.js
export const menuConfig = {
  Guest: [
    { name: "Blogs", path: "guest/blogs" },
    { name: "Home", path: "/" },
    { name: "Login", path: "/login" },
    { name: "Register", path: "/register" },
  ],
  Reader: [
    // Explore Blogs / Favourites / Notiofications  / Profile / Change Password
    { name: " Explore Blogs", path: "/reader/blogs" },
    { name: " Favourites", path: "/reader/favourites" },
    { name: "Notifications", path: "/reader/notifications" },
    { name: "Settings", path: "/reader/settings" },
    { name: "Profile", path: "/reader/profile" },
  ],
  Author: [
    // dashboard, create blog / my blogs / profile/ change-password / blog stats
    { name: "Dashboard", path: "/author/author-dashboard" },
    { name: "Create Blog", path: "/author/create-blog" },
    { name: "My Blogs", path: "/author/blogs/my-blog" },
    { name: "Blog Stats", path: "/author/stats" },
    { name: "Profile", path: "/author/profile" },
  ],
  Admin: [
    // Dashboard / Blogs // Users / Profile / Settings / Change password / Logout
    { name: "Dashboard", path: "/admin/dashboard" },
    { name: "Blogs", path: "/admin/blogs" },
    { name: "Users", path: "/admin/users" },
    { name: "Profile", path: "/admin/profile" },
    { name: "Settings", path: "/admin/settings" },
  ],
};
