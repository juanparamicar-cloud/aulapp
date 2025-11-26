import { Router } from "express";
import {createClass} from "../controllers/Clase.controller.js";
import { Autenticar } from "../middleware/AuthMiddleware.js";
import { createEstudiante } from "../controllers/Estudiante.controller.js";
import { getClases } from "../controllers/ObtenerClase.controller.js";

const router = Router();

router.post("/add",Autenticar,createClass);

router.post("/addEstudiante",Autenticar,createEstudiante);

router.get("/clases",Autenticar,getClases);

export default router ;
