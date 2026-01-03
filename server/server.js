const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth.routes");
const locationRoutes = require("./routes/location.routes");
const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api", locationRoutes);


// Health check
app.get("/health", (req, res) => res.json({ message: "Server running" }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
