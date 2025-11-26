import Class from "../models/Clase.model.js";

export async function obtenerClases() {
  return await Class.find();
}
