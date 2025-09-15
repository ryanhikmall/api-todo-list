// routes/taskRoutes.js
const express = require("express");
const router = express.Router();
const noteController = require("../controllers/noteController");
const { protect } = require("../middleware/authMiddleware");

// Menghubungkan URL path ke fungsi controller yang sesuai

// /api/tasks
router
  .route("/notes")
  .get(protect, noteController.getAllNotes)
  .post(protect, noteController.createNote);

// /api/tasks/:id
router
  .route("/notes/:id")
  .get(protect, noteController.getNoteById)
  .put(protect, noteController.updateNote)
  .delete(protect, noteController.deleteNote);

module.exports = router;
