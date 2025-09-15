// models/Note.js
const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema(
  {
    // Kita akan gunakan ID auto-increment yang sama, tapi kita ubah namanya
    noteId: {
      type: Number,
      unique: true,
    },
    title: {
      type: String,
      required: true,
      trim: true, // Menghapus spasi di awal/akhir judul
    },
    // Tambahkan field 'content'
    content: {
      type: String,
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
  },
  {
    // Opsi untuk menambahkan timestamp secara otomatis
    timestamps: true,
  }
);

module.exports = mongoose.model("Note", noteSchema);
