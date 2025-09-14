import mongoose from "mongoose";
import { userModel } from "../models/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"
import {v2 as cloudinary} from "cloudinary";

//api for registering of user
export async function registerUser(req,res){
    try{
      const {name,email,password}=req.body;
      console.log(req.body);
      const existUser=await userModel.findOne({email:email});
      if(existUser){
        return res.json({success:false,message:"Email already exists"});
      }
      const newUser=await userModel({name,email,password:await bcrypt.hash(password,10)});
      newUser.save();
      return res.json({success:true,message:"Registered Successfully!"})
    }catch(err){
        console.log(err.message);
        return res.json({success:false,message:err.message})
    }
}

//api for user login

export async function loginUser(req,res){
    try{
        const {email,password}=req.body;
        const user=await userModel.findOne({email});
        if(!user || !bcrypt.compare(password,user.password)){
           return res.json({success:false,message:"Invalid Credentials"});
        }
        const token=jwt.sign({id:user._id},process.env.JWT_SECRET);
        console.log(token);
        return res.json({success:true,message:"Logged In Successfully!",token})
    }catch(err){
        console.log(err.message);
        return res.json({success:false,message:err.message})
    }
}

//api for getting user data
export async function getUserData(req,res){
  try{
    const {id}=req.user;
    const user=await userModel.findById(id).select("-password");
    return res.json({success:true,user});
  }catch(err){
    console.log(err.message);
    return res.json({success:false,message:err.message})
  }
}

//api for uploading profil ephoto
export async function uploadUserProfile(req,res){
  try{
      const {id}=req.user;
      let imageURL;
      if(req.file){
         const imageUpload=await cloudinary.uploader.upload(req.file.path,{resource_type:"image"});
         imageURL=imageUpload.secure_url;
      }else{
        return res.json({success:false,message:"Upload photo!"})
      };
      await userModel.findByIdAndUpdate(id,{image:imageURL})
      return res.json({success:true,message:"Uploaded photo successfully!"})
  }catch(err){
    console.log(err.message);
    return res.json({success:false,message:err.message})
  }
}