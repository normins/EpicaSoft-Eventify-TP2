import jwt from 'jsonwebtoken';
export function requireAuth(req,res,next){ try{ const h=req.headers.authorization||''; const t=h.startsWith('Bearer ')?h.slice(7):null; if(!t) return res.status(401).json({error:'Token requerido'}); req.user=jwt.verify(t,process.env.JWT_SECRET); next(); }catch(e){ res.status(401).json({error:'Token inválido'});} }
