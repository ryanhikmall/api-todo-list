// controllers/noteController.js
const asyncHandler = require("express-async-handler");
const Note = require("../models/Note");
const Counter = require("../models/Counter");

// CREATE: Membuat catatan baru
exports.createNote = asyncHandler(async (req, res) => {
  const counter = await Counter.findOneAndUpdate(
    { _id: "noteCounter" },
    { $inc: { sequence_value: 1 } },
    { new: true, upsert: true }
  );

  // Pastikan title dan content ada
  const { title, content } = req.body;
  if (!title || !content) {
    res.status(400);
    throw new Error("Title dan content tidak boleh kosong");
  }

  const newNote = new Note({
    noteId: counter.sequence_value,
    title: title,
    content: content,
    user: req.user.id,
  });

  const savedNote = await newNote.save();
  res.status(201).json(savedNote);
});

// READ: Mendapatkan semua catatan pengguna
exports.getAllNotes = asyncHandler(async (req, res) => {
  const allNotes = await Note.find({ user: req.user.id });
  res.status(200).json(allNotes);
});

// READ: Mendapatkan satu catatan spesifik berdasarkan noteId
exports.getNoteById = asyncHandler(async (req, res) => {
  const note = await Note.findOne({ noteId: req.params.id, user: req.user.id });
  if (!note) {
    res.status(404);
    throw new Error("Catatan tidak ditemukan");
  }
  res.status(200).json(note);
});

// UPDATE: Mengubah catatan berdasarkan noteId
exports.updateNote = asyncHandler(async (req, res) => {
  const updatedNote = await Note.findOneAndUpdate(
    { noteId: req.params.id, user: req.user.id },
    req.body,
    { new: true, runValidators: true }
  );

  if (!updatedNote) {
    res.status(404);
    throw new Error("Catatan tidak ditemukan");
  }
  res.status(200).json(updatedNote);
});

// DELETE: Menghapus catatan berdasarkan noteId
exports.deleteNote = asyncHandler(async (req, res) => {
  const deletedNote = await Note.findOneAndDelete({
    noteId: req.params.id,
    user: req.user.id,
  });

  if (!deletedNote) {
    res.status(404);
    throw new Error("Catatan tidak ditemukan");
  }
  // Mengirim respons sukses dengan pesan
  res.status(200).json({ message: "Catatan berhasil dihapus" });
});
