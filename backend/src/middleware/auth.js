import jwt from 'jsonwebtoken';
import {User} from '../models/index.js';
export const session=u=>({email:u.email,name:u.name,role:u.role,society:u.society});
export function token(u){return jwt.sign({sub:String(u._id)},process.env.JWT_SECRET,{expiresIn:'1d'});}
export async function auth(req,res,next){try{const payload=jwt.verify(req.headers.authorization?.split(' ')[1]||'',process.env.JWT_SECRET);req.user=await User.findById(payload.sub);if(!req.user)throw Error();next();}catch{res.status(401).json({error:'Please sign in again.'});}}
