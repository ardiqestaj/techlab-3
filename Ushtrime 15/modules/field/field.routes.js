import express from "express";
import {
  createField,
  getAllFields,
  getOneField,
  editField,
  deleteField,
} from "./field.controller.js";

const router = express.Router();

router.post("/createField", createField);
router.get("/getAllFields", getAllFields);
router.get("/getOneField/:fieldId", getOneField);
router.put("/editField/:fieldId", editField);
router.delete("/deleteField/:fieldId", deleteField);

export default router;
