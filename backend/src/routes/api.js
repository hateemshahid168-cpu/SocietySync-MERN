import {Router} from 'express';
import {auth} from '../middleware/auth.js';
import * as a from '../controllers/auth.js';
import * as d from '../controllers/data.js';
const r=Router();const wrap=f=>(req,res,next)=>Promise.resolve(f(req,res)).catch(next);
r.get('/health',(req,res)=>res.json({ok:true}));r.post('/auth/signup',wrap(a.signup));r.post('/auth/login',wrap(a.login));r.get('/events',wrap(d.events));r.use(auth);r.get('/state',wrap(d.state));r.post('/events',wrap(d.saveEvent));r.put('/events/:id',wrap(d.saveEvent));r.delete('/events/:id',wrap(d.deleteEvent));r.post('/events/:id/register',wrap(d.register));r.delete('/tickets/:id',wrap(d.cancel));r.post('/memberships',wrap(d.membership));r.post('/reset',wrap(d.reset));export default r;
