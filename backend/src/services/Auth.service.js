import Admin from "../models/Admin.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

  export async function Login(correo,password) {
  const admin = await Admin.findOne({correo});
  if (!admin){
    throw new Error("correo o clave incorrecta");
  }
  const esContraseniaValida =await bcrypt.compare (password,admin.password)
  if (!esContraseniaValida){
    throw new Error("no sea sapo y copie la contraseña bien");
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
