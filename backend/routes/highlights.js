import express from "express";
import { requireAuth } from "../middleware/auth.js";
import Highlight from "../models/Highlight.js";

const router = express.Router();

router.post("/", requireAuth, async (req, res) => {
  try {
    const { pdfUuid, pageNumber, text, rectPercent, note } = req.body;
    if (!pdfUuid || pageNumber == null || !rectPercent) {
      return res.status(400).json({ message: "Missing fields" });
    }
    const h = new Highlight({
      pdfUuid,
      owner: req.user.id,
      pageNumber,
      text,
      rectPercent,
      note
    });
    await h.save();
    res.json({ highlight: h });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});


router.get("/pdf/:pdfUuid", requireAuth, async (req, res) => {
  const items = await Highlight.find({ pdfUuid: req.params.pdfUuid, owner: req.user.id });
  res.json({ items });
});


router.delete("/:id", requireAuth, async (req, res) => {
  const h = await Highlight.findOneAndDelete({ _id: req.params.id, owner: req.user.id });
  if (!h) return res.status(404).json({ message: "Not found" });
  res.json({ message: "Deleted" });
});


router.put("/:id", requireAuth, async (req, res) => {
  const update = req.body;
  const h = await Highlight.findOneAndUpdate({ _id: req.params.id, owner: req.user.id }, update, { new: true });
  if (!h) return res.status(404).json({ message: "Not found" });
  res.json({ highlight: h });
});

export default router;
