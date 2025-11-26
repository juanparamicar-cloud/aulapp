import Class from "../models/Clase.model.js" ;

export async function addClass(fecha,hora,tipoClase,duracion,vehiculo,profesor) {
  debugger;
  const newClass = await Class.create({fecha,hora,tipoClase,duracion,vehiculo,profesor});
  return newClass;

}
