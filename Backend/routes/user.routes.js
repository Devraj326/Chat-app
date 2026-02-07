import express from "express";
import protectRoute from "../middleware/protectRoute.js";
import { getUsersForSidebar, updateGamingProfile, updateGamingStatus, getUserProfile } from "../controllers/user.controller.js";

const router = express.Router();

router.get("/", protectRoute, getUsersForSidebar);
router.get("/profile/:id", protectRoute, getUserProfile);
router.put("/gaming-profile", protectRoute, updateGamingProfile);
router.put("/gaming-status", protectRoute, updateGamingStatus);

export default router;
