import { Router } from "express";
import { listDoctors, getDoctor } from "../controllers/doctorController.js";
const router = Router();
router.get("/", listDoctors);
router.get("/:id", getDoctor);
export default router;
