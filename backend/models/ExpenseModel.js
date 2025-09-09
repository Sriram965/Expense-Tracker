import mongoose from "mongoose";


const expenseSchema=new mongoose.Schema({
    userId:{
        type:String,
        required:true
    },
    icon:{type:String},
    category:{type:String,required:true},
    amount:{type:Number,required:true},
    date:{type:Date,default:Date.now}
},{timestamps:true});

export const expenseModel=mongoose.models.Expense ||  new mongoose.model("Expense",expenseSchema);