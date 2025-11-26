import Field from "./field.model.js";

export const createField = async (req, res) => {
  try {
    const { name, sports, dimensions, pricePerHour, surface } = req.body;
    const field = new Field({
      name: name,
      sports,
      dimensions,
      pricePerHour,
      surface,
    });
    await field.save();
    res.status(201).json({ message: "Field created", field, success: true });
  } catch (error) {
    console.log(error);
    res.status(400).json({ message: "Error creating Field", error });
  }
};

export const getAllFields = async (req, res) => {
  try {
    const fields = await Field.find({ isActive: true }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      length: fields.length,
      data: fields,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error,
    });
  }
};

export const getOneField = async (req, res) => {
  try {
    const filedId = req.params.filedId;
    const field = await Field.findById(filedId);
    if (!field) {
      return res.status(404).json({
        message: "Filed not found",
      });
    }
    res.status(200).json({
      success: true,
      data: field,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error,
    });
  }
};
