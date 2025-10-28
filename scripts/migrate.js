import fs from "fs/promises";
import path from "path";
import mongoose from "mongoose";
import dotenv from "dotenv";
import Evento from "../src/models/Evento.js";
import Invitado from "../src/models/Invitado.js";
import Proveedor from "../src/models/Proveedor.js";

dotenv.config();
const URI = process.env.MONGODB_URI;
const BD = path.resolve("bd");

async function readJSON(name){ try{ return JSON.parse(await fs.readFile(path.join(BD,name),"utf-8")); }catch{ return []; } }

async function main(){
  if(!URI){ console.error("Falta MONGODB_URI"); process.exit(1); }
  await mongoose.connect(URI);
  console.log("Conectado a Atlas");

  const [eventos, invitados, proveedores] = await Promise.all([
    readJSON("eventos.json"),
    readJSON("invitados.json"),
    readJSON("proveedores.json")
  ]);

  await Promise.all([Evento.deleteMany({}), Invitado.deleteMany({}), Proveedor.deleteMany({})]);

  const evtMap = new Map();
  for(const e of eventos){
    const doc = await Evento.create({
      nombre: e.nombre || e.titulo || "Evento",
      fecha: e.fecha ? new Date(e.fecha) : undefined,
      descripcion: e.descripcion || "",
      estado: e.estado || "activo"
    });
    if(e.id) evtMap.set(String(e.id), doc._id);
  }

  for(const p of proveedores){
    await Proveedor.create({
      nombre: p.nombre || "Proveedor",
      categoria: p.categoria || "",
      contacto: p.contacto || "",
      telefono: p.telefono || "",
      email: p.email || ""
    });
  }

  for(const i of invitados){
    await Invitado.create({
      nombre: i.nombre || "Invitado",
      email: i.email || "",
      telefono: i.telefono || "",
      rsvp: i.rsvp || "pendiente",
      evento: evtMap.get(String(i.eventoId || i.evento || i.idEvento || ""))
    });
  }

  console.log("✅ Migración completa");
  await mongoose.disconnect();
}
main().catch(e=>{ console.error("❌ Error en migración:", e); process.exit(1); });
