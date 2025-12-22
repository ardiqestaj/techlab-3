import express from "express";
import {
  createField,
  getAllFields,
  getOneField,
  editField,
  deleteField,
} from "./field.controller.js";
import {
  authorize,
  isAuthenticated,
} from "../../middleware/auth.middleware.js";

const router = express.Router();

router.post("/createField", isAuthenticated, authorize(["admin"]), createField);
router.get("/getAllFields", getAllFields);
router.get("/getOneField/:fieldId", getOneField);
router.put(
  "/editField/:fieldId",
  isAuthenticated,
  authorize(["admin", "moderator"]),
  editField
);
router.delete(
  "/deleteField/:fieldId",
  authorize(["admin"]),
  isAuthenticated,
  deleteField
);

export default router;
