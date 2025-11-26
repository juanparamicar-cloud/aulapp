import {addClass} from "../services/Clase.service.js";

export async function createClass(req,res) {
  try {
    debugger;
    const {fecha,hora,tipoClase,duracion,vehiculo,profesor} = req.body;
    const createdClass = await addClass(fecha,hora,tipoClase,duracion,vehiculo,profesor);
    res.json(createdClass);
  } catch (error) {
    res.status(401).json({error: error.message});
  }
}
