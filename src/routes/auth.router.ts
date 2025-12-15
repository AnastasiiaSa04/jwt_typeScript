import { Router } from "express";
import { login, refreshToken } from "../controllers/auth.controller.js";
import { authenticateJWT } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/login", login);
router.post("/refresh-token", authenticateJWT, refreshToken);

export default router;

