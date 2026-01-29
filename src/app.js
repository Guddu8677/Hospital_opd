const express = require("express");
const tokenRoutes = require("./routes/tokenRoutes");

const app = express();

app.use(express.json());

app.use("/api/v1", tokenRoutes);

app.get("/", (req, res) => {
  res.send("Adaptive Elastic Medical Scheduling Engine (AEMS) is running");
});

module.exports = app;
