import express from "express";
import { body, validationResult } from "express-validator";
import Data from "../models/Data.js";
import CryptoJS from "crypto-js";
import dotenv from "dotenv";

dotenv.config();
const router = express.Router();
const SECRET_KEY = process.env.SECRET_KEY || "ph4QgnWw3"; 


const encryptData = (text) => CryptoJS.AES.encrypt(text, SECRET_KEY).toString();
const decryptData = (cipherText) =>
  CryptoJS.AES.decrypt(cipherText, SECRET_KEY).toString(CryptoJS.enc.Utf8);
const hashBiometric = (biometric) =>
  CryptoJS.SHA256(biometric).toString(); 

router.post(
  "/",
  [
    
    body("name").isString().trim().notEmpty().withMessage("Name is required."),
    body("mobile")
      .isMobilePhone("en-IN")
      .withMessage("Mobile number must be 10 digits (Indian format)."),
    body("email").isEmail().normalizeEmail().withMessage("Invalid email format."),
    body("biometric").isString().trim().notEmpty().withMessage("Biometric input is required."),
  ],
  async (req, res) => {
    
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, mobile, email, biometric } = req.body;

    try {
     
      const biometricHash = hashBiometric(biometric);
      const encryptedBiometric = encryptData(biometric);

      const existingUser = await Data.findOne({ biometric: biometricHash });
      if (existingUser) {
        return res.status(400).json({
          message: "Biometric already exists. Try a different biometric or log in.",
        });
      }

      const encryptedName = encryptData(name);
      const encryptedMobile = encryptData(mobile);
      const encryptedEmail = encryptData(email);

      const newData = new Data({
        name: encryptedName,
        mobile: encryptedMobile,
        email: encryptedEmail,
        biometric: biometricHash, 
        biometricEncrypted: encryptedBiometric, 
      });

      await newData.save();
      res.status(201).json({ message: "Registration successful!" });
    } catch (error) {
      console.error("Registration Error:", error);
      res.status(500).json({ message: "Server error during registration.", error: error.message });
    }
  }
);

router.get("/:biometric", async (req, res) => {
  const { biometric } = req.params;

  try {

    const biometricHash = hashBiometric(biometric);

    const userData = await Data.findOne({ biometric: biometricHash });
    if (!userData) {
      return res.status(404).json({ message: "User not found." });
    }


    const decryptedData = {
      name: decryptData(userData.name),
      mobile: decryptData(userData.mobile),
      email: decryptData(userData.email),
    };

    res.status(200).json(decryptedData);
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Server error during login.", error: error.message });
  }
});

export default router;