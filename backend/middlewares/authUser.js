import jwt from "jsonwebtoken";

export async function authUser(req,res,next){
    try{
        const token=req.headers?.authorization?.split(" ")[1];
        if(!token) return res.json({success:false,message:"Invalid Token"});
        jwt.verify(token,process.env.JWT_SECRET,(err,decoded)=>{
            if(err)return res.json({success:false,message:err.message});
            req.user=decoded;
            next();
        })
    }catch(err){
        console.log(err.message);
        return res.json({success:false,message:err.message})
    }
}