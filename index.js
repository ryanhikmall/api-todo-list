// index.js (Final Version)
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const app = express();
const port = 3000;

app.use(express.json());

// ## KONEKSI DATABASE ##
const MONGO_URI = process.env.MONGO_URI;

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ Berhasil terhubung ke MongoDB Atlas"))
  .catch((err) => console.error("❌ Gagal terhubung ke MongoDB:", err));

// ## ROUTES ##
const noteRoutes = require("./routes/noteRoutes");
const userRoutes = require("./routes/userRoutes");

// Gunakan routes dengan prefix /api
app.use("/api", noteRoutes);
app.use("/api/auth", userRoutes);

const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode ? res.statusCode : 500;
  res.status(statusCode);

  res.json({
    message: err.message,
    stack: process.env.NODE_ENV == "production" ? null : err.stack,
  });
};

app.use(errorHandler);

// ## RUN SERVER ##
app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});
