import { expenseModel } from "../models/ExpenseModel.js";



//api for getting all expenses
export async function getAllExpenses(req,res){
    try{
        const {id}=req.user;
        const expenses=await expenseModel.find({userId:id}).sort({date:-1});
        return res.json({success:true,expenses}) 
    }catch(err){
        console.log(err.message);
        return res.json({success:false,message:err.message})
    }
}

//api for adding expenses
export async function addExpense(req,res){
    try{
        const {id}=req.user;
        const {category,amount,icon}=req.body;
        const newExpense=new expenseModel({
            userId:id,
            category,
            amount,
            icon
        })
        newExpense.save();
        return res.json({success:true,message:"New Expense Added Successfully!"});
    }catch(err){
        console.log(err.message);
        return res.json({success:false,message:err.message})
    }
}

//api for deleting expense
export async function deleteExpense(req,res){
    try{
      const {id}=req.params;
      await expenseModel.findByIdAndDelete(id);
      return res.json("Deleted Expense Successfully!");
    }catch(err){
        console.log(err.message);
        return res.json({success:false,message:err.message})
    }
}