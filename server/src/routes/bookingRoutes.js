import express from "express";
import {
  createBooking,
  getMyBookings,
  cancelBooking,
} from "../controllers/bookingController.js";
import { optionalAuth, protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", optionalAuth, createBooking);
router.get("/my", protect, getMyBookings);
router.patch("/:id/cancel", protect, cancelBooking);

export default router;
