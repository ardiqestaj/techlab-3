import express from "express";
import {
  createUser,
  getAllUsers,
  getOneUser,
  editUser,
  deleteUser,
  getMe,
  deleteMe,
  editMe,
  changePassword,
} from "./user.controller.js";
import {
  authorize,
  isAuthenticated,
} from "../../middleware/auth.middleware.js";

const router = express.Router();
//
router.post("/create", createUser);
router.get(
  "/getAll",
  isAuthenticated,
  authorize(["admin", "moderatorit"]),
  getAllUsers
);
router.get(
  "/getMe",
  isAuthenticated,
  authorize(["admin", "moderatorit", "user"]),
  getMe
);

router.put(
  "/editMe",
  isAuthenticated,
  authorize(["admin", "moderatorit", "user"]),
  editMe
);

router.delete(
  "/deleteMe",
  isAuthenticated,
  authorize(["admin", "moderator", "user"]),
  deleteMe
);
router.get(
  "/getOneUser/:userId",
  isAuthenticated,
  authorize(["admin", "moderatorit"]),
  getOneUser
);
router.put(
  "/editUser/:userId",
  isAuthenticated,
  authorize(["admin", "moderatorit"]),
  editUser
);
router.delete(
  "/deleteUser/:userId",
  isAuthenticated,
  authorize(["admin"]),
  deleteUser
);

// change password
router.patch("/changePassword", isAuthenticated, changePassword);

export default router;
