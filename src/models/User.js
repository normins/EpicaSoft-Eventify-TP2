import mongoose from 'mongoose';import bcrypt from 'bcryptjs';
const S=new mongoose.Schema({nombre:String,email:{type:String,unique:true,required:true,lowercase:true},password:{type:String,required:true},rol:{type:String,enum:['admin','organizador'],default:'organizador'}},{timestamps:true});
S.pre('save',async function(n){ if(!this.isModified('password')) return n(); const salt=await bcrypt.genSalt(10); this.password=await bcrypt.hash(this.password,salt); n(); });
S.methods.comparePassword=function(c){ return bcrypt.compare(c,this.password); };
export default mongoose.model('User',S);
