import { Router } from "express";
import { showContactForm, sendContactForm } from "../controllers/contactController.js";

const router = Router();

router.get("/", showContactForm);
router.post("/", sendContactForm);

export default router;
