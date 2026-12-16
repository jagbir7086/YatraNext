import express from "express";
import { searchHotels } from "../controllers/hotelController.js";

const router = express.Router();

router.get("/", searchHotels);

export default router;
