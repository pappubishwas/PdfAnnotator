import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/auth.js";
import pdfRoutes from "./routes/pdfs.js";
import highlightRoutes from "./routes/highlights.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());


const UPLOAD_DIR = process.env.UPLOAD_DIR || "uploads";
app.use("/uploads", express.static(path.join(process.cwd(), UPLOAD_DIR)));

app.use("/api/auth", authRoutes);
app.use("/api/pdfs", pdfRoutes);
app.use("/api/highlights", highlightRoutes);

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("API working");
});

connectDB(process.env.MONGO_URI)
  .then(() => {
    app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("DB connect error:", err);
  });
