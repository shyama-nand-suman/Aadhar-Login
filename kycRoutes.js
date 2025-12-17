import express from "express";
import multer from "multer";
import prisma from "../prismaClient.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});

const upload = multer({ storage });

router.post("/upload", upload.single("document"), async (req, res) => {
  try {
    const { userId, docType } = req.body;

    const doc = await prisma.documents.create({
      data: {
        userId: Number(userId),
        docType,
        filePath: req.file.path,
      },
    });

    res.json(doc);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
