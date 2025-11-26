import express from "express";
import { createField, getAllFields, getOneField } from "./field.controller.js";

const router = express.Router();

router.post("/createField", createField);
router.get("/getAllFields", getAllFields);
router.get("/getOneField/:filedId", getOneField);

export default router;
