import mongoose from 'mongoose';
const {Schema}=mongoose;
export const User=mongoose.model('User',new Schema({email:{type:String,unique:true,required:true},name:String,role:String,society:String,passwordHash:String,joined:[String]}));
export const Event=mongoose.model('Event',new Schema({id:{type:String,unique:true},title:String,society:String,capacity:Number,registered:Number,checkedIn:Number,date:String,endTime:String},{strict:false}));
const ticketSchema=new Schema({id:{type:String,unique:true},email:String,eventId:String,studentName:String,roll:String,status:String,registeredAt:String});
ticketSchema.index({email:1,eventId:1},{unique:true});
export const Ticket=mongoose.model('Ticket',ticketSchema);
