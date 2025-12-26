import express from "express";
import {
  cancelMyBooking,
  createBooking,
  deleteBooking,
  getAllBookings,
  getBookingStats,
  getMyBookings,
  updateStatus,
} from "./booking.controller.js";
import {
  authorize,
  isAuthenticated,
} from "../../middleware/auth.middleware.js";

const router = express.Router();

router.post("/createBooking/:fieldId", isAuthenticated, createBooking);
router.get(
  "/getAllBookings",
  isAuthenticated,
  authorize(["admin", "moderator"]),
  getAllBookings
);

router.get(
  "/getMyBookings",
  isAuthenticated,
  authorize(["user", "moderator", "admin"]),
  getMyBookings
);

router.get(
  "/getBookingStats",
  isAuthenticated,
  authorize(["admin", "moderator"]),
  getBookingStats
);

router.patch("/cancelMyBooking/:bookingId", isAuthenticated, cancelMyBooking);
router.delete(
  "/deleteBooking/:bookingId",
  isAuthenticated,
  authorize(["moderator", "admin"]),
  deleteBooking
);
router.patch(
  "/updateStatus/:bookingId",
  isAuthenticated,
  authorize(["moderator", "admin"]),
  updateStatus
);
export default router;
