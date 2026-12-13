const express = require("express");
const Message = require("../models/Message");

const router = express.Router();

/* ye key badal sakti ho - isse hi tum messages dekhogi */
const ADMIN_KEY = "anshika_admin_2026";

router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }
    await Message.create({ name, email, message });
    res.status(201).json({
      success: true,
      message: "Thanks! We will get back to you within one working day.",
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* sirf tumhare liye - saare messages */
router.get("/all", async (req, res) => {
  try {
    if (req.query.key !== ADMIN_KEY) {
      return res.status(401).json({ success: false, message: "Not allowed" });
    }
    const list = await Message.find().sort({ createdAt: -1 });
    res.json({ success: true, count: list.length, messages: list });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;