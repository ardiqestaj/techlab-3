import mongoose from "mongoose";

const fieldSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    sports: {
      type: [String],
      enum: ["football", "basketball", "volleyball", "handball", "tennis"],
      required: true,
    },
    dimensions: { length: Number, width: Number },
    pricePerHour: { type: Number, required: true },
    surface: { type: String, required: true },
    isActive: { type: Boolean, default: true },
    openTime: { type: Number, required: true }, // 10
    closeTime: { type: Number, required: true }, //23
  },
  { timestamps: true }
);

const Field = mongoose.model("Field", fieldSchema);

export default Field;
