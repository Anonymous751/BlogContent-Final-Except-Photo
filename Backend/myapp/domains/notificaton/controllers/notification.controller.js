import Notification from "../../notificaton/model/notification.model.js";
import { markAsRead, markAllAsReadForUser } from "../../notificaton/services/notification.services.js";

// Get notifications for logged-in user (Admin + Reader)
export const getMyNotifications = async (req, res) => {
  try {
    const userId = req.user._id;

    const notifications = await Notification.find({ "recipients.user": userId })
      .sort({ createdAt: -1 })
      .populate("actor", "username email avatar")
      .populate("blog", "title");

    const mapped = notifications.map((n) => {
      const recipient = n.recipients.find(
        (r) => r.user.toString() === userId.toString()
      );
      return {
        _id: n._id,
        blog: n.blog,
        actor: n.actor,
        message: n.message,
        type: n.type,
        read: recipient ? recipient.read : false,
        createdAt: n.createdAt,
      };
    });

    res.json(mapped);
  } catch (err) {
    console.error("❌ getMyNotifications error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Mark one notification as read for current user
export const markNotificationRead = async (req, res) => {
  try {
    const userId = req.user._id;
    const notificationId = req.params.id;
    await markAsRead(notificationId, userId);
    res.json({ message: "Marked as read" });
  } catch (err) {
    console.error("❌ markNotificationRead error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Mark all notifications as read for current user
export const markAllRead = async (req, res) => {
  try {
    const userId = req.user._id;
    await markAllAsReadForUser(userId);
    res.json({ message: "All notifications marked as read" });
  } catch (err) {
    console.error("❌ markAllRead error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
