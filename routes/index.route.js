import { Router } from "express";
import { renderHome } from "../controllers/indexController.js";

const router = Router();

router.get("/", renderHome);

export default router;
