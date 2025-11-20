import { Router } from "express";
import { renderProjects, renderProjectDetail } from "../controllers/projectController.js";

const router = Router();

router.get("/", renderProjects);
router.get("/:id", renderProjectDetail);

export default router;
