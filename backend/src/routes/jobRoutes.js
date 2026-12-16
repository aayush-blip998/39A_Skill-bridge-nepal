import { Router } from "express";
import {
  getJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
} from "../controllers/jobController.js";
import { protect, requireRole } from "../middleware/authMiddleware.js";

const router = Router();

router.use(protect);

router.get("/", getJobs);
router.get("/:id", getJobById);
router.post("/", requireRole("employer", "admin"), createJob);
router.put("/:id", requireRole("employer", "admin"), updateJob);
router.delete("/:id", requireRole("employer", "admin"), deleteJob);

export default router;
