import jwt from 'jsonwebtoken';import User from '../models/User.js';
const sign=u=>jwt.sign({id:u._id,email:u.email,rol:u.rol},process.env.JWT_SECRET,{expiresIn:'7d'});
export async function register(req,res,n){ try{ const {nombre,email,password,rol}=req.body; if(await User.findOne({email})) return res.status(409).json({error:'Email ya registrado'}); const u=await User.create({nombre,email,password,rol}); res.status(201).json({user:{id:u._id,nombre:u.nombre,email:u.email,rol:u.rol},token:sign(u)});}catch(e){n(e);} }
export async function login(req,res,n){ try{ const {email,password}=req.body; const u=await User.findOne({email}); if(!u||!await u.comparePassword(password)) return res.status(401).json({error:'Credenciales inválidas'}); res.json({user:{id:u._id,nombre:u.nombre,email:u.email,rol:u.rol},token:sign(u)});}catch(e){n(e);} }
export async function profile(req,res){ res.json({user:req.user}); }
