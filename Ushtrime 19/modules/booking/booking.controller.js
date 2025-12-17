import Field from "../field/field.model.js";
import Booking from "./booking.model.js";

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

    if (startHour < field.openTime || endHour > field.closeTime) {
      return res.status(400).json({
        message: "Booking is outside field working hours",
      });
    }

    // booking startTime 9
    // sa ja dergojm na endTime 10

    // booking endTime 10
    // sa ja dergojm na startTime 9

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
      user: "6908e96adc968a37803fa28d",
      field: fieldId,
      startTime,
      endTime,
      sport,
      pricePerHour: field.pricePerHour,
      totalPrice,
    });
    // send booking email
    res.status(201).json(booking);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error });
  }
};
