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
    const name = req.query.name;
    const minPrice = req.query.minPrice;
    const maxPrice = req.query.maxPrice;
    const sport = req.query.sport;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const query = { isActive: true };
    if (name) {
      query.name = { $regex: name, $options: "i" };
    }

    if (minPrice && maxPrice) {
      query.pricePerHour = { $gte: minPrice, $lte: maxPrice };
    } else if (minPrice) {
      query.pricePerHour = { $gte: minPrice };
    } else if (maxPrice) {
      query.pricePerHour = { $lte: maxPrice };
    }
    if (sport) {
      query.sports = { $in: sport };
    }

    const fields = await Field.find(query)
      .sort({
        createdAt: -1,
      })
      .skip(skip)
      .limit(limit);

    const totalDocuments = await Field.countDocuments(query);

    res.status(200).json({
      success: true,
      length: fields.length,
      totalDocuments,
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

export const editField = async (req, res) => {
  try {
    const fieldId = req.params.fieldId;
    const { name, sports, dimensions, pricePerHour, surface } = req.body;
    const field = await Field.findById(fieldId);
    if (!field) {
      return res.status(404).json({
        message: "Field not found",
      });
    }
    field.name = name || field.name;
    field.sports = sports || field.sports;
    field.dimensions = dimensions || field.dimensions;
    field.pricePerHour = pricePerHour || field.pricePerHour;
    field.surface = surface || field.surface;
    await field.save();
    res.status(200).json({
      succes: true,
      message: "Field updated successfully",
      data: field,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

export const deleteField = async (req, res) => {
  try {
    const fieldId = req.params.fieldId;
    await Field.findByIdAndUpdate(fieldId, { isActive: false });
    res.status(200).json({
      message: "Field deleted succesfully",
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};
