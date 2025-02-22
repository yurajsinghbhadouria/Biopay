import express from "express";
import { body, validationResult } from "express-validator";
import Data from "../models/Data.js";

const router = express.Router();

router.post(
  "/",
  [
    body("name").isString().trim().notEmpty(),
    body("mobile").isMobilePhone().notEmpty(),
    body("email").isEmail().normalizeEmail(),
    body("biometric").isString().notEmpty(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, mobile, email, biometric } = req.body;

    try {
     
      const existingUser = await Data.findOne({ biometric });
      if (existingUser) {
        return res
          .status(400)
          .json({
            message:
              "Biometric data already exists. Use a different biometric or login.",
          });
      }

     
      const newData = new Data({ name, mobile, email, biometric });
      await newData.save();
      res.status(201).json({ message: "Data saved successfully." });
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message });
    }
  }
);

router.get("/:biometric", async (req, res) => {
  const { biometric } = req.params;

  try {
    const userData = await Data.findOne({ biometric });

    if (!userData) {
      return res.status(404).json({ message: "User not found." });
    }

    res.status(200).json(userData);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

export default router;
