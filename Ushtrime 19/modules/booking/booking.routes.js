import express from "express";
import { createBooking } from "./booking.controller.js";

const router = express.Router();

router.post("/createBooking/:fieldId", createBooking);

export default router;
