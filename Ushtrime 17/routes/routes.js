import express from "express";
import userRoutes from "../modules/user/user.routes.js";
import fieldsRoutes from "../modules/field/field.routes.js";
import authRoutes from "../modules/auth/auth.routes.js";
const router = express.Router();

router.use("/users", userRoutes);
router.use("/fields", fieldsRoutes);
router.use("/auth", authRoutes);
export default router;
