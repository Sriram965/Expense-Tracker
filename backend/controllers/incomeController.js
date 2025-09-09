import { incomeModel } from "../models/IncomeModel.js";


//api for getting all incomes
export async function getAllIncomes(req,res){
    try{
        const {id}=req.user;
        const incomes=await incomeModel.find({userId:id}).sort({date:-1});
        return res.json({success:true,incomes}) 
    }catch(err){
        console.log(err.message);
        return res.json({success:false,message:err.message})
    }
}

//api for adding incomes
export async function addIncome(req,res){
    try{
        const {id}=req.user;
        const {source,amount,icon}=req.body;
        const newIncome=new incomeModel({
            userId:id,
            source,
            amount,
            icon
        })
        newIncome.save();
        return res.json({success:true,message:"New Income Added Successfully!"});
    }catch(err){
        console.log(err.message);
        return res.json({success:false,message:err.message})
    }
}

//api for deleting income
export async function deleteIncome(req,res){
    try{
      const {id}=req.params;
      await incomeModel.findByIdAndDelete(id);
      return res.json("Deleted Income Successfully!");
    }catch(err){
        console.log(err.message);
        return res.json({success:false,message:err.message})
    }
}