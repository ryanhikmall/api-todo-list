// routes/userRoutes.js
const express = require("express");
const router = express.Router();
const { body } = require("express-validator"); // <-- 1. Impor 'body'
const userControllers = require("../controllers/userControllers");

// 2. Tambahkan aturan validasi sebagai middleware
router.post(
  "/register",
  [
    body("email", "Tolong masukkan email yang valid").isEmail(),
    body("username", "Username tidak boleh kosong").not().isEmpty(),
    body("password", "Password harus terdiri dari minimal 6 karakter").isLength(
      { min: 6 }
    ),
  ],
  userControllers.register
);

router.post("/login", userControllers.login);

module.exports = router;
