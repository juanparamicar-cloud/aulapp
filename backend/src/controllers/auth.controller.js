 import { Login as LoginService } from "../services/Auth.service.js";

 export async function Login(req,res) {
    try {
      const { correo,password} = req.body;
      const resultado = await LoginService(correo,password);
      res.json(resultado);
    } catch (error) {
      res.status(401).json({error:error.message});
    }
 }
