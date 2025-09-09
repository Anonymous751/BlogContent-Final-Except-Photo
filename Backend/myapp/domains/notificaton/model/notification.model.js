import mongoose from "mongoose";

const RecipientSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  read: { type: Boolean, default: false },
});

const NotificationSchema = new mongoose.Schema({
  blog: { type: mongoose.Schema.Types.ObjectId, ref: "Blog", required: false }, // optional link to blog
  actor: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // who triggered the notification (author)
  message: { type: String, required: true },
  type: { type: String, enum: ["admin", "reader"], required: true },
  recipients: [RecipientSchema], // per-user read status
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Notification", NotificationSchema);
