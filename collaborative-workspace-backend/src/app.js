const express = require("express");
const cors = require("cors");

const app = express();

// ✅ ALLOW FRONTEND
app.use(
  cors({
    origin: "http://localhost:5175",
    credentials: true,
  })
);

app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

// routes
const authRoutes = require("./auth/auth.routes");
const workspaceRoutes = require("./routes/workspace.routes");

app.use("/auth", authRoutes);
app.use("/workspaces", workspaceRoutes);

module.exports = app;
