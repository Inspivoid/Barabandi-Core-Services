const express = require("express");
const app = express();

const userRoutes = require("./routes/UserRoutes/userRoutes");
const errorHandler = require("./middlewares/errorHandler");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) =>
  res.json({
    service: "Barabandi-Core-Services",
    env: process.env.NODE_ENV || "local",
  })
);

app.use("/api/users", userRoutes);

// 404 handler
app.use((req, res, next) => {
  res.status(404).json({ message: "Not Found" });
});

// error handler
app.use(errorHandler);

module.exports = app;
