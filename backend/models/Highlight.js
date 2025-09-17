import mongoose from "mongoose";

const highlightSchema = new mongoose.Schema({
  pdfUuid: { type: String, required: true, index: true },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  pageNumber: { type: Number, required: true },
  text: { type: String },
  rectPercent: {
    top: Number,
    left: Number,
    width: Number,
    height: Number
  },
  note: String,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Highlight", highlightSchema);
