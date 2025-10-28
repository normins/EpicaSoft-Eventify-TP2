import mongoose from 'mongoose';
const Schema = new mongoose.Schema({ nombre:{type:String,required:true,trim:true}, fecha:Date, descripcion:{type:String,default:''}, estado:{type:String,enum:['activo','cancelado'],default:'activo'} },{timestamps:true});
export default mongoose.model('Evento', Schema);
