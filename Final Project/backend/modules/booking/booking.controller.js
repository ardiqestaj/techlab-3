import Field from "../field/field.model.js";
import Booking from "./booking.model.js";
import User from "../user/user.model.js";
import {
  sendBookingConfirmationEmail,
  sendBookingPaidEmail,
} from "../../config/email.js";

export const createBooking = async (req, res) => {
  try {
    const fieldId = req.params.fieldId;
    const { startTime, endTime, sport } = req.body;

    if (!startTime || !endTime || !sport) {
      return res.status(400).json({
        message: "Missing required fields",
      });
    }

    if (endTime <= startTime) {
      return res.status(400).json({
        message: "Invalid time range",
      });
    }

    const field = await Field.findById(fieldId);
    if (!field) {
      return res
        .status(404)
        .json({ message: "Field not found", success: false });
    }

    const start = new Date(startTime);
    const end = new Date(endTime);

    console.log(start, "start");
    console.log(end, "end");
    const startHour = start.getHours() + start.getMinutes() / 60;
    const endHour = end.getHours() + end.getMinutes() / 60;
    console.log(startHour, "startHour");
    console.log(endHour, "endHour");
    console.log(field.openTime, "field.openTime");
    console.log(field.closeTime);
    // 10.              10            11            23
    if (startHour - 1 < field.openTime || endHour - 1 > field.closeTime) {
      return res.status(400).json({
        message: "Booking is outside field working hours",
      });
    }

    const overLap = await Booking.findOne({
      field: fieldId,
      isActive: true,
      status: { $ne: "canceled" },
      endTime: { $gt: start },
      startTime: { $lt: end },
    });
    console.log(overLap, "overLap");

    if (overLap) {
      return res.status(400).json({
        message: "This time slot is alreday booked",
      });
    }

    const hours = (end.getTime() - start.getTime()) / (1000 * 60 * 60);
    console.log(hours, "hours");
    const totalPrice = hours * field.pricePerHour;

    const booking = await Booking.create({
      user: req.user._id,
      field: fieldId,
      startTime,
      endTime,
      sport,
      pricePerHour: field.pricePerHour,
      totalPrice,
    });

    const populatedBooking = await Booking.findById(booking._id)
      .populate("user", "firstName lastName email")
      .populate("field", "name");

    // send booking confirmation email
    sendBookingConfirmationEmail(
      populatedBooking.user.email,
      `${populatedBooking.user.firstName} ${populatedBooking.user.lastName}`,
      {
        fieldName: populatedBooking.field.name,
        sport: populatedBooking.sport,
        startTime: populatedBooking.startTime,
        endTime: populatedBooking.endTime,
        pricePerHour: populatedBooking.pricePerHour,
        totalPrice: populatedBooking.totalPrice,
      }
    );

    res.status(201).json(booking);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error });
  }
};

export const getAllBookings = async (req, res) => {
  try {
    const status = req.query.status;
    const sport = req.query.sport;
    const userName = req.query.userName;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const query = { isActive: true };
    if (status) {
      query.status = status;
    }
    if (sport) {
      query.sport = sport;
    }
    if (userName) {
      const users = await User.find({
        isActive: true,
        $or: [
          { firstName: { $regex: userName, $options: "i" } },
          { lastName: { $regex: userName, $options: "i" } },
        ],
      }).select("_id");
      const userIds = users.map((user) => user._id);
      query.user = { $in: userIds };
    }

    const bookings = await Booking.find(query)
      .populate("user", "firstName lastName")
      .populate("field", "name")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalDocuments = await Booking.countDocuments(query);

    res.status(200).json({
      length: bookings.length,
      totalDocuments,
      data: bookings,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

export const getMyBookings = async (req, res) => {
  try {
    const status = req.query.status;
    const sport = req.query.sport;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const query = { isActive: true, user: req.user._id };
    if (status) {
      query.status = status;
    }
    if (sport) {
      query.sport = sport;
    }

    const bookings = await Booking.find(query)
      .populate("user", "firstName lastName")
      .populate("field", "name")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalDocuments = await Booking.countDocuments(query);

    res.status(200).json({
      length: bookings.length,
      totalDocuments,
      data: bookings,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

export const cancelMyBooking = async (req, res) => {
  try {
    const bookingId = req.params.bookingId;
    const booking = await Booking.findOne({
      _id: bookingId,
      user: req.user._id,
    });

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }
    booking.status = "canceled";
    await booking.save();
    res.status(201).json("Status Updated");
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

export const deleteBooking = async (req, res) => {
  try {
    const bookingId = req.params.bookingId;
    await Booking.findByIdAndUpdate(bookingId, { isActive: false });
    res.status(200).json({ message: "Booking Deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

export const updateStatus = async (req, res) => {
  try {
    const bookingId = req.params.bookingId;
    const booking = await Booking.findById(bookingId);
    const status = req.body.status;

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    const previousStatus = booking.status;
    booking.status = status;
    await booking.save();

    // send email when status is updated to "paid"
    if (status === "paid" && previousStatus !== "paid") {
      const populatedBooking = await Booking.findById(bookingId)
        .populate("user", "firstName lastName email")
        .populate("field", "name");

      sendBookingPaidEmail(
        populatedBooking.user.email,
        `${populatedBooking.user.firstName} ${populatedBooking.user.lastName}`,
        {
          fieldName: populatedBooking.field.name,
          sport: populatedBooking.sport,
          startTime: populatedBooking.startTime,
          endTime: populatedBooking.endTime,
          totalPrice: populatedBooking.totalPrice,
        }
      );
    }

    res.status(201).json("Status Updated");
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

export const getBookingStats = async (req, res) => {
  try {
    const startDate = req.query.startDate
      ? new Date(req.query.startDate)
      : null;

    const endDate = req.query.endDate ? new Date(req.query.endDate) : null;

    const baseQuery = { isActive: true };

    if (startDate && endDate) {
      baseQuery.createdAt = { $gte: startDate, $lte: endDate };
    }

    const totalBooking = await Booking.countDocuments(baseQuery);
    const bookingByStatus = await Booking.aggregate([
      { $match: baseQuery },
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
          totalRevenue: { $sum: "$totalPrice" },
        },
      },
    ]);

    const totalRevenueResults = await Booking.aggregate([
      { $match: { ...baseQuery, status: "paid" } },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$totalPrice" },
        },
      },
    ]);

    const averageRevenueResults = await Booking.aggregate([
      { $match: { ...baseQuery, status: "paid" } },
      {
        $group: {
          _id: null,
          avgRevenue: { $avg: "$totalPrice" },
        },
      },
    ]);

    const bookingsBySport = await Booking.aggregate([
      { $match: baseQuery },
      {
        $group: {
          _id: "$sport",
          count: { $sum: 1 },
          totalRevenue: {
            $sum: {
              $cond: [{ $eq: ["$status", "paid"] }, "$totalPrice", 0],
            },
          },
        },
      },
      { $sort: { count: -1 } },
    ]);

    const bookingsByField = await Booking.aggregate([
      { $match: baseQuery },
      {
        $group: {
          _id: "$field",
          count: { $sum: 1 },
          totalRevenue: {
            $sum: {
              $cond: [{ $eq: ["$status", "paid"] }, "$totalPrice", 0],
            },
          },
        },
      },
      { $sort: { count: -1 } },
      { $limit: 10 },
    ]);

    const bookingsByMonth = await Booking.aggregate([
      { $match: baseQuery },
      {
        $group: {
          _id: {
            year: { $year: "$createdAt" },
            month: { $month: "$createdAt" },
          },
          count: { $sum: 1 },
          totalRevenue: {
            $sum: {
              $cond: [{ $eq: ["$status", "paid"] }, "$totalPrice", 0],
            },
          },
        },
      },
      { $sort: { "_id.year": -1, "_id.month": -1 } },
      { $limit: 12 },
    ]);
    res.status(200).json({
      succes: true,
      data: {
        overView: {
          totalBooking,
          totalRevenueResults,
          averageRevenueResults,
        },
        bookingByStatus: {
          pending: bookingByStatus.pending,
          paid: bookingByStatus.paid,
          canceled: bookingByStatus.canceled,
        },
        bookingsBySport,
        bookingsByField,
        bookingsByMonth,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error", error });
  }
};
