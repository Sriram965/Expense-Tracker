import express from "express";
import { getUserData, loginUser, registerUser, uploadUserProfile } from "../controllers/userController.js";
import { authUser } from "../middlewares/authUser.js";
import { upload } from "../middlewares/multer.js";


export const userRouter=express.Router();

//api for registering for new users
userRouter.post("/register",registerUser);
userRouter.post("/login",loginUser);
userRouter.get("/get-profile",authUser,getUserData);
userRouter.post("/upload-photo",authUser,upload.single("image"),uploadUserProfile);
