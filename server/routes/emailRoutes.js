import express from "express";
import Email from "../models/Email.js";

const router = express.Router();

router.post("/notifyregister", async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: "Email is required" });

    const existingEmail = await Email.findOne({ email });
    if (existingEmail) return res.status(400).json({ error: "Email already registered" });

    await new Email({ email }).save();
    res.status(201).json({ message: "Email registered successfully" });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/count", async (req, res) => {
  try {
    const count = await Email.countDocuments();
    res.json({ count });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

export default router; 
