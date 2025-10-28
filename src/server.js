import dotenv from "dotenv";
dotenv.config();
import app from "./app.js";
import { connectDB } from "./config/db.js";

const PORT = process.env.PORT || 3000;
const URI = process.env.MONGODB_URI;

if(!URI){ 
  console.error("❌ Falta MONGODB_URI en .env");
  process.exit(1);
}

connectDB(URI).then(()=>{
  app.listen(PORT, ()=> console.log(`🚀 Web y API en http://localhost:${PORT}`));
}).catch(err=>{
  console.error("❌ No se pudo conectar a Atlas:", err.message);
  process.exit(1);
});
