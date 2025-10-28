import mongoose from 'mongoose';
const Schema = new mongoose.Schema({ nombre:{type:String,required:true,trim:true}, email:{type:String,trim:true}, telefono:{type:String,trim:true}, rsvp:{type:String,enum:['pendiente','confirmado','rechazado'],default:'pendiente'}, evento:{type:mongoose.Schema.Types.ObjectId, ref:'Evento'} },{timestamps:true});
export default mongoose.model('Invitado', Schema);
