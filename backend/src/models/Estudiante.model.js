import mongoose from "mongoose";

const estudianteSchema = new mongoose.Schema({
  nombre : String,
  apellido : String,
  documento : String,
  correo : String
});

const Estudiante =mongoose.model("usuarios",estudianteSchema)
export default Estudiante;
