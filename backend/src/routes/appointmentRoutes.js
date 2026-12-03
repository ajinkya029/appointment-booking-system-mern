import { Router } from "express";
import { protect, doctorOnly } from "../middleware/auth.js";
import {
  createAppointment,
  listAppointments,
  updateAppointment,
  availableSlots,
} from "../controllers/appointmentController.js";
const router = Router();
router.use(protect);
router.get("/slots", availableSlots);
router.get("/", listAppointments);
router.post("/", createAppointment);
router.patch("/:id", updateAppointment);
export default router;
