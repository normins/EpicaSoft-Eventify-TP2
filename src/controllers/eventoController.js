import Evento from '../models/Evento.js';
export async function listar(req,res,n){ try{ res.json(await Evento.find().sort({createdAt:-1})); }catch(e){n(e);} }
export async function obtener(req,res,n){ try{ const d=await Evento.findById(req.params.id); if(!d) return res.status(404).json({error:'No encontrado'}); res.json(d);}catch(e){n(e);} }
export async function crear(req,res,n){ try{ res.status(201).json(await Evento.create(req.body)); }catch(e){n(e);} }
export async function actualizar(req,res,n){ try{ const d=await Evento.findByIdAndUpdate(req.params.id,req.body,{new:true}); if(!d) return res.status(404).json({error:'No encontrado'}); res.json(d);}catch(e){n(e);} }
export async function eliminar(req,res,n){ try{ const d=await Evento.findByIdAndDelete(req.params.id); if(!d) return res.status(404).json({error:'No encontrado'}); res.json({ok:true}); }catch(e){n(e);} }
