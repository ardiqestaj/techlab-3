import express from "express";
import {
  createUser,
  getAllUsers,
  getOneUser,
  editUser,
  deleteUser,
} from "./user.controller.js";

const router = express.Router();
//
router.post("/create", createUser);
router.get("/getAll", getAllUsers);
router.get("/getOneUser/:userId", getOneUser);
router.put("/editUser/:userId", editUser);
router.delete("/deleteUser/:userId", deleteUser);
export default router;
