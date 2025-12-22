import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import User from "../modules/user/user.model.js";

dotenv.config();
const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY;

export const isAuthenticated = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res
      .status(401)
      .json({ message: "Access denied, no token provided" });
  }

  const token = authHeader.split(" ")[1];
  console.log(token);
  try {
    const decode = jwt.verify(token, JWT_SECRET_KEY);
    console.log(decode, "decoded");
    const user = await User.findById(decode.id);
    req.user = user;
    next();
  } catch (error) {
    console.log(error, "eror");
    res.status(401).json({ message: "Invalid Token" });
  }
};

export const authorize = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res
        .status(401)
        .json({ message: "Access denied, insufficient permission" });
    }

    if (roles && !roles.includes(req.user.role)) {
      return res
        .status(403)
        .json({ message: "Access denied, insufficint permision" });
    }
    next();
  };
};
