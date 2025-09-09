import mongoose from "mongoose";

const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    image:{
        type:String,
        default:"https://res.cloudinary.com/dlwgmwuuc/image/upload/v1756713441/upload_area_hcjumi.png"
    }
})

export const userModel=mongoose.models.user || mongoose.model("user",userSchema);