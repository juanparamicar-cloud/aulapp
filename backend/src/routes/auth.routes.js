import { Router } from "express";
import { Login } from "../controllers/Auth.controller.js";
import { Login1 } from "../controllers/AuthStudent.controller.js";

const router = Router();

// ✅ Ruta de login
router.post("/login", Login); // ruta de el login de admins
router.post("/login1",Login1); // ruta de el login de estudiantes

export default router;
