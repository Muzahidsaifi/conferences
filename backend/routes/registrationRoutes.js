import express from "express";
import { registerConference, getAllRegistrations } from "../controllers/registrationController.js";
import { auth, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/create", auth, registerConference);
router.get("/all", auth, admin, getAllRegistrations);

export default router;
