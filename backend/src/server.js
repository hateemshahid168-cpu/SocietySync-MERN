import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import {connectDatabase} from './config/database.js';
import {seed} from './services/seed.js';
import api from './routes/api.js';
if(!process.env.MONGO_URI||!process.env.JWT_SECRET||process.env.JWT_SECRET.length<32)throw Error('Configure MONGO_URI and JWT_SECRET (32+ characters).');
const app=express();app.use(cors({origin:process.env.CLIENT_ORIGIN||'http://localhost:5173'}));app.use(express.json({limit:'5mb'}));app.use('/api',api);app.use((err,req,res,next)=>{console.error(err);res.status(err.code===11000?409:500).json({error:err.code===11000?'Record already exists.':'Server error.'});});await connectDatabase();await seed();app.listen(process.env.PORT||5000,()=>console.log('SocietySync API ready'));
