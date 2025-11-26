import { addEstudiante } from "../services/Estudiante.service.js";

export async function createEstudiante(req,res) {
  try {
    const {nombre,apellido,documento,correo} = req.body;
    const createdEstudiante= await addEstudiante(nombre,apellido,documento,correo);
    res.json(createdEstudiante);
  } catch (error) {
    res.status(401).json({error: error.message});
  }
}
