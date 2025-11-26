import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import {connectDB} from "./database.js"
import authRoutes from "./routes/auth.routes.js"
import  protectedRoutes from "./routes/protected.routes.js";


dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth1",authRoutes); // login de estudiantes
app.use ("/api/class1",protectedRoutes); // ruta que ejecute el get de la collecion usuarios
app.use("/api/auth",authRoutes);
app.use("/api/class",protectedRoutes);
app.use("/api/estudiante",protectedRoutes);
connectDB();

app.listen(process.env.PORT, () => {
  console.log(" Servidor ejecutándose en el puerto", process.env.PORT);
});



export default app ;
