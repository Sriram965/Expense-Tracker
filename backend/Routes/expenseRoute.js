import express from "express";
import { addExpense, deleteExpense, getAllExpenses } from "../controllers/expenseController.js";
import { authUser } from "../middlewares/authUser.js";

export const expenseRouter=express.Router();

expenseRouter.post("/add-expense",authUser,addExpense);
expenseRouter.get("/all-expenses",authUser,getAllExpenses);
expenseRouter.delete("/delete/:id",authUser,deleteExpense);