import express from "express";
import multer from "multer";
import { v4 as uuidv4 } from "uuid";
import PdfFile from "../models/PdfFile.js";
import { requireAuth } from "../middleware/auth.js";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
dotenv.config();

const router = express.Router();
const UPLOAD_DIR = process.env.UPLOAD_DIR || "uploads";
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});
const upload = multer({ storage });


router.post("/upload", requireAuth, upload.single("pdf"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });
    const pdfUuid = uuidv4();
    const pdf = new PdfFile({
      uuid: pdfUuid,
      filename: req.file.filename,
      originalName: req.file.originalname,
      owner: req.user.id
    });
    await pdf.save();
    res.json({ pdf });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Upload failed" });
  }
});


router.get("/my", requireAuth, async (req, res) => {
  const list = await PdfFile.find({ owner: req.user.id }).sort({ uploadedAt: -1 });
  res.json({ list });
});


router.get("/:uuid", requireAuth, async (req, res) => {
  const pdf = await PdfFile.findOne({ uuid: req.params.uuid, owner: req.user.id });
  if (!pdf) return res.status(404).json({ message: "Not found" });
  res.json({ pdf });
});


router.delete("/:uuid", requireAuth, async (req, res) => {
  const pdf = await PdfFile.findOneAndDelete({ uuid: req.params.uuid, owner: req.user.id });
  if (!pdf) return res.status(404).json({ message: "Not found" });

  const p = path.join(process.cwd(), (process.env.UPLOAD_DIR || "uploads"), pdf.filename);
  try { fs.unlinkSync(p); } catch (e) {}
  res.json({ message: "Deleted" });
});


router.get("/file/:uuid", requireAuth, async (req, res) => {
  const pdf = await PdfFile.findOne({ uuid: req.params.uuid, owner: req.user.id });
  if (!pdf) return res.status(404).json({ message: "Not found" });
  res.json({ filename: pdf.filename, originalName: pdf.originalName });
});

export default router;
