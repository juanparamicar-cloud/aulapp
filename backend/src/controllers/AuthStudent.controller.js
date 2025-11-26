 import { Login1 as LoginServices } from "../services/AuthStudent.service.js";

 export async function Login1(req,res) {
    try {
      const { correo,documento} = req.body;
      const resultado = await LoginServices(correo,documento);
      res.json(resultado);
    } catch (error) {
      res.status(401).json({error:error.message});
    }
}
