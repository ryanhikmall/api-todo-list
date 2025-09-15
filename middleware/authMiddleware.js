// middleware/authMiddleware.js (Versi yang sudah benar)
const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, "kunci_rahasia_sangat_aman");
      req.user = decoded;
      next();
    } catch (error) {
      // Tambahkan 'return' untuk menghentikan fungsi di sini
      return res
        .status(401)
        .json({ message: "Token tidak valid, otorisasi ditolak" });
    }
  }

  if (!token) {
    // Tambahkan 'return' untuk menghentikan fungsi di sini juga
    return res
      .status(401)
      .json({ message: "Tidak ada token, otorisasi ditolak" });
  }
};

module.exports = { protect };
