import mongoose from "mongoose";


const incomeSchema=new mongoose.Schema({
    userId:{
        type:String,
        required:true
    },
    icon:{type:String},
    source:{type:String,required:true},
    amount:{type:Number,required:true},
    date:{type:Date,default:Date.now}
},{timestamps:true})

export const incomeModel=mongoose.models.Income ||  new mongoose.model("Income",incomeSchema);