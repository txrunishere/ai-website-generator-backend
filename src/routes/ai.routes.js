import { Router } from "express";
import { handleGenerateCode } from "../controllers/ai.controller.js";

const router = Router();

router.route("/generate-code").post(handleGenerateCode);

export default router;
