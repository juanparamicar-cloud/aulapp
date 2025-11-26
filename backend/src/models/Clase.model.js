import mongoose from "mongoose";

const classSchema = new mongoose.Schema({
    fecha: String,
    hora: String,
    tipoClase: String,
    duracion : String,
    vehiculo: String,
    profesor: {
        nombre: {
        type: String
      },
        correoElectronico: {
        type: String
      }
    }
});

const Class =mongoose.model("clases",classSchema)
export default Class;
