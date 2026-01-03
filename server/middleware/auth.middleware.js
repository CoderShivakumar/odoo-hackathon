const jwt = require("jsonwebtoken");
const JWT_SECRET = "hackathon_secret_key"; // same as in your auth.controller.js

// Middleware to protect routes
function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // Expect: Bearer <token>

  if (!token) return res.status(401).json({ error: "Access denied. Token missing." });

  try {
    const user = jwt.verify(token, JWT_SECRET);
    req.user = user; // attach user info to request
    next();
  } catch (err) {
    return res.status(403).json({ error: "Invalid or expired token." });
  }
}

module.exports = { authenticateToken };
