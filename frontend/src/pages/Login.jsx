import React, { useContext, useState } from "react";
import { toast } from "react-toastify";
import validator from "validator"
import { axiosInstance } from "../utils/axiosInstance";
import { apiPaths } from "../utils/apiPaths";
import {useNavigate} from "react-router-dom"
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const [logged,setLogged]=useState(true);
  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");

  const navigate=useNavigate();
  const {setToken}=useContext(AuthContext);


  async function handleSubmit(e){
    e.preventDefault();
    if(!validator.isEmail(email)){
      toast.error("Invalid Email");
      return;
    }
    try{
        if(logged){
          const {data}=await axiosInstance.post(apiPaths.user.login,{email,password});
          if(data.success){
            toast.success(data.message);
            localStorage.setItem("token",data.token);
            setToken(data.token);
            navigate("/");
          }else{
            toast.error(data.message);
          }
        }else{
            const {data}=await axiosInstance.post(apiPaths.user.register,{name,email,password});
            if(data.success){
              toast.success(data.message);
              setLogged(true);
            }else{
              toast.error(data.message);
            }
        }
      }catch(err){
        toast.error(err.message);
      }finally{
        setName("");
        setEmail("");
        setPassword("");
      }
  }


  return (
    <div>
      <div className="h-screen  flex items-center justify-center">
        <form className="w-1/2" onSubmit={handleSubmit}>
          <div className="bg-white min-w-1/2 rounded-xl border border-gray-200 shadow-2xl flex flex-col gap-6 p-10">
            <p className="text-myblue text-3xl font-semibold">{logged?"Welcome Back!":"Create An Account"}</p>
            <p>{logged?"Please Enter Your details to log in":"Please sign up to create account"}</p>
            {!logged && 
              <div>
                <p>Name:</p>
                <input type="text" placeholder="sri" onChange={(e)=>setName(e.target.value)} value={name} className="w-full p-3 bg-gray-100 rounded-xl mt-2" required/>
              </div> 
            }
            <div>
              <p>Email:</p>
              <input type="email" placeholder="x@gmail.com" onChange={(e)=>setEmail(e.target.value)} value={email} className="w-full p-3 mt-2 bg-gray-100 rounded-xl" required/>
            </div>
            <div>
              <p>Password:</p>
              <input type="password" placeholder="Min 8 characters" onChange={(e)=>setPassword(e.target.value)} value={password} className="w-full p-3  mt-2 bg-gray-100 rounded-xl" required minLength={8}/>
            </div>
            <button className="bg-myblue text-lg py-2 cursor-pointer  text-white rounded-xl" >{logged?"Login":"Signup"} </button>
            {
              logged?
              <p className="text-sm text-gray-600 ">Don't have an account? <span className="text-myblue ml-2 underline cursor-pointer" onClick={()=>setLogged(false)}>Signup</span></p>:
              <p className="text-sm text-gray-600 ">Already have an account?<span className="text-myblue ml-2 underline cursor-pointer" onClick={()=>setLogged(true)}>Login</span></p>
            }
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
