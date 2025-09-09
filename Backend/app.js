// 1. Environment Configuration
import dotenv from "dotenv";
dotenv.config();

// 2. Core Dependencies
import express from "express";
import cors from "cors";
import path from "path";
import cookieParser from "cookie-parser";
import logger from "morgan";
import { fileURLToPath } from "url";
import { dirname } from "path";

// 3. Custom Modules
import { connectDB } from "./config/db.config.js";
import userRoutes from "../Backend/myapp/domains/users/routes/user.route.js";
import blogRoutes from "../Backend/myapp/domains/blogs/routes/blog.route.js";
import commentRoutes from "../Backend/myapp/domains/comments/routes/comment.route.js";
import likeRoutes from "../Backend/myapp/domains/likes/routes/likes.route.js";
import fileRoutes from "./routes/file.route.js";
import notificationRoutes from './myapp/domains/notificaton/routes/notification.route.js'

// 4. App Initialization
const app = express();

// __dirname replacement in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// 5. Database Connection
connectDB();

// 6. Middleware Configuration
app.use(cors({
  origin: "http://localhost:5174",  // Allow frontend URL
  credentials: true,               // Allow cookies
}));


app.use(logger("dev"));  // HTTP request logger
app.use(express.json());  // Parse JSON requests
app.use(express.urlencoded({ extended: false }));  // Parse URL-encoded data
app.use(cookieParser());  // Parse cookies
app.use(express.static(path.join(__dirname, "public")));  // Serve static files


// 7. Routes Setup
app.use("/api/users", userRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/likes", likeRoutes);
app.use("/api/files", fileRoutes);
app.use('/api/notifications', notificationRoutes);


// 8. 404 Error Handling (Route Not Found)
app.use((req, res, next) => {
  next(createError(404));  // Forward to error handler
});

// 9. Global Error Handler
app.use((err, req, res, next) => {
  res.locals.message = err.message;  // Error message
  res.locals.error = req.app.get("env") === "development" ? err : {};  // Detailed error in dev environment

  // Send error response
  res.status(err.status || 500).json({ error: err.message });
});

export default app;
