import express from "express";
import { registerUser, loginUser, getUsers } from "../controllers/authController.js";
import { protect, authorize } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

// Only superadmin can access
router.get("/users", protect, authorize("superadmin"), getUsers);

export default router;
