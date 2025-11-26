import  Estudiante  from "../models/Estudiante.model.js";

export async function addEstudiante(nombre,apellido,documento,correo) {
  const newEstudiante = await Estudiante.create({nombre,apellido,documento,correo});
  return newEstudiante;

}
