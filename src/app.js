
const express = require("express");
const taskRoutes = require("./routes/task.routes");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    name: "DevOps Task API",
    version: "1.0.0",
    status: "running"
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    timestamp: new Date().toISOString()
  });
});

app.use("/api/tasks", taskRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

module.exports = app;

