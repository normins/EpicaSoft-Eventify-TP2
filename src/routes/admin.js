import { Router } from "express";
import Evento from "../models/Evento.js";
import Invitado from "../models/Invitado.js";
import Proveedor from "../models/Proveedor.js";

const r = Router();

// Dashboard
r.get("/", async (req,res)=>{
  const [eventos, invitados, proveedores] = await Promise.all([
    Evento.find().sort({createdAt:-1}).limit(5),
    Invitado.find().sort({createdAt:-1}).limit(5),
    Proveedor.find().sort({createdAt:-1}).limit(5),
  ]);
  res.render("dashboard", { title: "Panel Eventify", eventos, invitados, proveedores });
});

/** EVENTOS */
r.get("/eventos", async (req,res)=>{
  const eventos = await Evento.find().sort({createdAt:-1});
  res.render("eventos/lista", { title:"Eventos", eventos });
});
r.get("/eventos/nuevo", (req,res)=> res.render("eventos/form", { title:"Nuevo Evento", evento:{} }));
r.post("/eventos", async (req,res)=>{
  await Evento.create(req.body);
  res.redirect("/admin/eventos");
});
r.get("/eventos/:id/editar", async (req,res)=>{
  const evento = await Evento.findById(req.params.id);
  res.render("eventos/form", { title:"Editar Evento", evento });
});
r.post("/eventos/:id", async (req,res)=>{
  await Evento.findByIdAndUpdate(req.params.id, req.body);
  res.redirect("/admin/eventos");
});
r.post("/eventos/:id/eliminar", async (req,res)=>{
  await Evento.findByIdAndDelete(req.params.id);
  res.redirect("/admin/eventos");
});

/** INVITADOS */
r.get("/invitados", async (req,res)=>{
  const invitados = await Invitado.find().populate("evento").sort({createdAt:-1});
  res.render("invitados/lista", { title:"Invitados", invitados });
});
r.get("/invitados/nuevo", async (req,res)=>{
  const eventos = await Evento.find().sort({nombre:1});
  res.render("invitados/form", { title:"Nuevo Invitado", invitado:{}, eventos });
});
r.post("/invitados", async (req,res)=>{
  await Invitado.create(req.body);
  res.redirect("/admin/invitados");
});
r.get("/invitados/:id/editar", async (req,res)=>{
  const [invitado, eventos] = await Promise.all([Invitado.findById(req.params.id), Evento.find().sort({nombre:1})]);
  res.render("invitados/form", { title:"Editar Invitado", invitado, eventos });
});
r.post("/invitados/:id", async (req,res)=>{
  await Invitado.findByIdAndUpdate(req.params.id, req.body);
  res.redirect("/admin/invitados");
});
r.post("/invitados/:id/eliminar", async (req,res)=>{
  await Invitado.findByIdAndDelete(req.params.id);
  res.redirect("/admin/invitados");
});

/** PROVEEDORES */
r.get("/proveedores", async (req,res)=>{
  const proveedores = await Proveedor.find().sort({createdAt:-1});
  res.render("proveedores/lista", { title:"Proveedores", proveedores });
});
r.get("/proveedores/nuevo", (req,res)=> res.render("proveedores/form", { title:"Nuevo Proveedor", proveedor:{} }));
r.post("/proveedores", async (req,res)=>{
  await Proveedor.create(req.body);
  res.redirect("/admin/proveedores");
});
r.get("/proveedores/:id/editar", async (req,res)=>{
  const proveedor = await Proveedor.findById(req.params.id);
  res.render("proveedores/form", { title:"Editar Proveedor", proveedor });
});
r.post("/proveedores/:id", async (req,res)=>{
  await Proveedor.findByIdAndUpdate(req.params.id, req.body);
  res.redirect("/admin/proveedores");
});
r.post("/proveedores/:id/eliminar", async (req,res)=>{
  await Proveedor.findByIdAndDelete(req.params.id);
  res.redirect("/admin/proveedores");
});

export default r;
