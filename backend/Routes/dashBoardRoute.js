import express from "express";
import { getDashboardData } from "../controllers/dashboardController.js";
import { authUser } from "../middlewares/authUser.js";

export const dashboardRouter=express.Router();


dashboardRouter.get("/get-data",authUser,getDashboardData);