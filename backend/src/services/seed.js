import bcrypt from 'bcryptjs';
import {User,Event,Ticket} from '../models/index.js';
import {seedEvents,seedRegistrations} from '../data/events.js';
export async function seed(){if(process.env.DEMO_MODE!=='true')return;for(const [email,name,role,society,joined] of [['student@uol.edu.pk','Demo Student','student',null,['Robotech Society']],['organizer@uol.edu.pk','Demo Organizer','organizer','Robotech Society',[]]]){await User.updateOne({email},{$setOnInsert:{name,role,society,joined,passwordHash:await bcrypt.hash('password123',12)}},{upsert:true});}if(!await Event.exists({})){await Event.insertMany(seedEvents);await Ticket.insertMany(seedRegistrations.map(r=>({...r,email:'student@uol.edu.pk',studentName:'Demo Student'})));}}
