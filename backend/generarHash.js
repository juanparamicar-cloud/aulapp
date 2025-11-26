import bcrypt from "bcryptjs";

(async () => {
  const password = "Pass2024*"; // tu contraseña
  const hash = await bcrypt.hash(password, 10);
  console.log("✅ Hash generado:");
  console.log(hash);
})();
