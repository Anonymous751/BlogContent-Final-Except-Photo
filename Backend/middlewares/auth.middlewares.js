import { verifyToken } from "../helpers/jwt.helper.js";
import User from "../myapp/domains/users/models/user.model.js";

export const requireAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Unauthorized. Token missing" });
    }

    const token = authHeader.split(" ")[1];

    let payload;
    try {
      payload = verifyToken(token);
    } catch (err) {
      return res
        .status(401)
        .json({ error: "Unauthorized. Invalid or expired token" });
    }

    const user = await User.findById(payload.id).select("-password");
    if (!user) {
      return res.status(401).json({ error: "Unauthorized. User not found" });
    }

    req.user = user; // attach user to request
    next();
  } catch (err) {
    return res
      .status(401)
      .json({ error: "Unauthorized. Invalid or expired token" });
  }
};

export const requireRole = (allowedRoles = []) => {
  return (req, res, next) => {
    if (!req.user || !req.user.roles) {
      return res.status(403).json({ error: "Forbidden. No roles found." });
    }

    const hasAccess = req.user.roles.some((role) =>
      allowedRoles.includes(role)
    );

    if (!hasAccess) {
      return res.status(403).json({
        error: "Forbidden. You don't have permission to access this route.",
      });
    }

    next();
  };
};

// Require Admin role specifically
export const requireAdmin = (req, res, next) => {
  if (!req.user || !req.user.roles.includes("Admin")) {
    return res.status(403).json({ message: "Access denied. Admins only." });
  }
  next();
};
