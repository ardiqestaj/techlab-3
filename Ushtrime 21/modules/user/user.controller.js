import { sendWellcomeEmail } from "../../config/email.js";
import User from "./user.model.js";
import bcrypt from "bcrypt";

export const createUser = async (req, res) => {
  try {
    // const firstName = req.body.firstName
    // const lastName = req.body.lastName
    // const email = req.body.email
    // const password = req.body.password
    // const phoneNumber = req.body.phoneNumber
    // const identityCard = req.body.identityCard;

    const { firstName, lastName, email, password, phoneNumber, identityCard } =
      req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      phoneNumber,
      identityCard,
    });

    await user.save();
    // send wellcome email
    sendWellcomeEmail(user.email, `${user.firstName} ${user.lastName}`);
    res.status(201).json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error,
    });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const name = req.query.name;
    const email = req.query.email;
    const role = req.query.role;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const query = { isActive: true };
    if (name) {
      query.$or = [
        { firstName: { $regex: name, $options: "i" } },
        { lastName: { $regex: name, $options: "i" } },
      ];
    }
    if (email) {
      query.email = { $regex: email, $options: "i" };
    }
    if (role) {
      query.role = role;
    }

    const users = await User.find(query)
      .select("-password")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalDocuments = await User.countDocuments(query);

    res.status(200).json({
      success: true,
      length: users.length,
      totalDocuments,
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error,
    });
  }
};
export const getMe = async (req, res) => {
  try {
    console.log(req.user, "fsdfs");
    const userId = req.user._id;
    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }
    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
      error,
    });
  }
};

export const editMe = async (req, res) => {
  try {
    const userId = req.user._id;
    const { firstName, lastName, email, phoneNumber, identityCard } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }
    if (firstName) {
      user.firstName = firstName;
    }
    if (lastName) {
      user.lastName = lastName;
    }
    if (email) {
      user.email = email;
    }
    if (phoneNumber) {
      user.phoneNumber = phoneNumber;
    }
    if (identityCard) {
      user.identityCard = identityCard;
    }

    await user.save();
    res.status(200).json({
      succes: true,
      message: "User updated successfully",
      data: user,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

export const deleteMe = async (req, res) => {
  try {
    const userId = req.user._id;
    await User.findByIdAndUpdate(userId, { isActive: false });
    res.status(200).json({
      message: "User deleted succesfully",
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

export const getOneUser = async (req, res) => {
  try {
    const userId = req.params.userId;

    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }
    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
      error,
    });
  }
};

export const editUser = async (req, res) => {
  try {
    const userId = req.params.userId;
    const { firstName, lastName, email, role, phoneNumber, identityCard } =
      req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }
    if (firstName) {
      user.firstName = firstName;
    }
    if (lastName) {
      user.lastName = lastName;
    }
    if (email) {
      user.email = email;
    }
    if (phoneNumber) {
      user.phoneNumber = phoneNumber;
    }
    if (identityCard) {
      user.identityCard = identityCard;
    }

    if (role && req.user.role === "admin") {
      user.role = role;
    }

    await user.save();
    res.status(200).json({
      succes: true,
      message: "User updated successfully",
      data: user,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const userId = req.params.userId;
    await User.findByIdAndUpdate(userId, { isActive: false });
    res.status(200).json({
      message: "User deleted succesfully",
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

export const changePassword = async (req, res) => {
  try {
    const userId = req.user._id;
    const user = await User.findById(userId).select("password");
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const oldPassword = req.body.oldPassword;
    const newPassword = req.body.newPassword;
    const confirmPassword = req.body.confirmPassword;
    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        succes: false,
        message: "Password dosn't match",
      });
    }
    const isOldPasswordValid = await bcrypt.compare(oldPassword, user.password);
    if (!isOldPasswordValid) {
      return res.status(400).json({
        success: false,
        message: "Old password is incorrect",
      });
    }
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    await user.save();
    res.status(200).json({ message: "Password changed successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};
