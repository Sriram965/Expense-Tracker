import express from "express";
import { getUserData, loginUser, registerUser } from "../controllers/userController.js";
import { authUser } from "../middlewares/authUser.js";


export const userRouter=express.Router();

//api for registering for new users
userRouter.post("/register",registerUser);
userRouter.post("/login",loginUser);
userRouter.get("/get-profile",authUser,getUserData);
