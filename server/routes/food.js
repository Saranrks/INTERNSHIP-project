// routes/food.js
const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const Food = require("../models/Food");

// Ensure uploads/food directory exists
const uploadDir = path.join(__dirname, "..", "uploads", "food");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

// Multer storage config
const storage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, uploadDir),
  filename: (_, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});
const upload = multer({ storage });

// ✅ Create food item
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const imagePath = req.file ? `uploads/food/${req.file.filename}` : null;
    const food = new Food({ ...req.body, image: imagePath });
    await food.save();
    res.status(201).json({ success: true, message: "Food item added", food });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ✅ Get all food items
router.get("/", async (_, res) => {
  try {
    const foods = await Food.find().sort({ createdAt: -1 });
    res.json(foods);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ✅ Delete food item
router.delete("/:id", async (req, res) => {
  try {
    const food = await Food.findByIdAndDelete(req.params.id);
    if (!food) return res.status(404).json({ success: false, message: "Not found" });

    // Delete the image file if exists
    if (food.image) {
      const imgPath = path.join(__dirname, "..", food.image);
      if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    }
    res.json({ success: true, message: "Food deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
