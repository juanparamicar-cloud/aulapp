import { obtenerClases } from "../services/getClase.service.js";

export async function getClases(req, res) {
  try {
    const clases = await obtenerClases();
    res.json(clases);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener las clases" });
  }
}
