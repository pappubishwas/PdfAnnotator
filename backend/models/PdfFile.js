import mongoose from "mongoose";

const pdfSchema = new mongoose.Schema({
  uuid: { type: String, required: true, unique: true },
  filename: { type: String, required: true },
  originalName: { type: String },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  uploadedAt: { type: Date, default: Date.now }
});

export default mongoose.model("PdfFile", pdfSchema);
