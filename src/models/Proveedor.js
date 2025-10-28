import mongoose from 'mongoose';
const Schema = new mongoose.Schema({ nombre:{type:String,required:true,trim:true}, categoria:{type:String,trim:true}, contacto:{type:String,trim:true}, telefono:{type:String,trim:true}, email:{type:String,trim:true} },{timestamps:true});
export default mongoose.model('Proveedor', Schema);
