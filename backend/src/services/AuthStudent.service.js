import AdminStudent from "../models/Estudiante.model.js";
//import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function Login1(correo,documento) {
  const admin = await AdminStudent.findOne({correo});
  if (!admin){
    throw new Error("correo o clave incorrecta");
  }
  if (documento !== admin.documento) {
    return res.status(401).json({ message: "Documento incorrecto" });
  }
     const token = jwt.sign(
      { id: admin._id, correo: admin.correo },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    return {
      token:token,
      user : {
        id : admin._id,
        name:admin.name,
        email : admin.email
      }
    }


}
