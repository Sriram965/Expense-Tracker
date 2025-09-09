import express from "express";
import { authUser } from "../middlewares/authUser.js";
import { addIncome, deleteIncome, getAllIncomes } from "../controllers/incomeController.js";

export const incomeRouter=express.Router();

incomeRouter.post("/add-income",authUser,addIncome);
incomeRouter.get("/all-incomes",authUser,getAllIncomes);
incomeRouter.delete("/delete/:id",authUser,deleteIncome);