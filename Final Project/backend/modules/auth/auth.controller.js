import User from "../user/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY;

export const login = async (req, res) => {
  try {
    const email = req.body.email;
    const password = req.body.password;

    const user = await User.findOne({ email, isActive: true }).select(
      "password"
    );

    if (!user) {
      return res.status(401).json({ message: "Invalid credencials" });
    }

    console.log(password, "passwordi qe u dergu prej frontit");
    console.log(user.password, "hash password ne databaze");
    const isMAtch = await bcrypt.compare(password, user.password);

    if (!isMAtch) {
      return res.status(401).json({ message: "Invalid credencials" });
    }

    const payload = {
      id: user._id,
      role: user.role,
    };

    // 1) payload
    // 2) secret key
    // 3) Expired time
    const token = jwt.sign(payload, JWT_SECRET_KEY, { expiresIn: "8h" });

    res.status(200).json({
      success: true,
      token,
    });
  } catch (error) {
    console.log(error, "error");
    res.status(500).json({ message: "Server Error", error });
  }
};
