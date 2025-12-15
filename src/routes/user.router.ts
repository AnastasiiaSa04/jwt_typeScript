import { Router } from "express";
import { updateUserEmail, deleteUserAccount, updateUserRole } from "../controllers/user.controller.js";
import { authenticateJWT, authorizeRole } from "../middleware/authMiddleware.js";

const router = Router();

router.put("/update-email", authenticateJWT, updateUserEmail);
router.delete("/delete-account", authenticateJWT, deleteUserAccount);
router.put("/update-role", authenticateJWT, authorizeRole("admin"), updateUserRole);

export default router;
