import express from "express";
import { addConference, getConferences, getConference, deleteConference } from "../controllers/conferenceController.js";
import { auth, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/add", auth, admin, addConference);
router.delete("/:id", auth, admin, deleteConference);
router.get("/", getConferences);
router.get("/:id", getConference);

export default router;
