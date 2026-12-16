import express from "express";
import Enquiry from "../models/Enquiry.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { fullName, email, phone, message = "" } = req.body;

    if (!fullName?.trim() || !email?.trim() || !phone?.trim()) {
      return res.status(400).json({
        message: "Full name, email, and phone number are required",
      });
    }

    const enquiry = await Enquiry.create({
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      message: message.trim(),
    });

    return res.status(201).json({
      message: "Enquiry received! Our travel experts will reach out soon.",
      enquiry,
    });
  } catch (err) {
    console.error("Enquiry error:", err.message);
    return res.status(500).json({ message: "Failed to submit enquiry" });
  }
});

export default router;
