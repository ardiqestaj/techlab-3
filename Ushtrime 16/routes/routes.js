import express from "express";
import userRoutes from "../modules/user/user.routes.js";
import fieldsRoutes from "../modules/field/field.routes.js";
const router = express.Router();

router.use("/users", userRoutes);
router.use("/fields", fieldsRoutes);

export default router;
