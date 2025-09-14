import express from "express";
import cors from "cors";
import "dotenv/config"
import { connectDB } from "./config/mongoDb.js";
import { userRouter } from "./Routes/userRoute.js";
import { incomeRouter } from "./Routes/incomeRoute.js";
import { expenseRouter } from "./Routes/expenseRoute.js";
import { dashboardRouter } from "./Routes/dashBoardRoute.js";
import { connectCloudinary } from "./config/cloudinary.js";



const app=express();


//common middlewares
app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.use(cors())

//configs
connectDB();
connectCloudinary();

//api's for routers
app.use("/api/user",userRouter);
app.use("/api/income",incomeRouter);
app.use("/api/expense",expenseRouter);
app.use("/api/dashboard",dashboardRouter);


app.get("/",(req,res)=>{
    res.send("server is working!")
})


//creating  a server
app.listen(process.env.PORT,(req,res)=>{
    console.log(`App is running on port ${process.env.PORT}`);
})