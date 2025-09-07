import React, { useState } from "react";
import { toast } from "react-toastify";
import validator from "validator"

const Login = () => {
  const [logged,setLogged]=useState(false);
  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");

  function handleSubmit(e){
    e.preventDefault();
    if(!validator.isEmail(email)){
      toast.error("Invalid Email");
      return;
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
            <p>
              {
                logged?
                <p className="text-sm text-gray-600 ">Don't have an account? <span className="text-myblue ml-2 underline cursor-pointer" onClick={()=>setLogged(false)}>Signup</span></p>:
                <p className="text-sm text-gray-600 ">Already have an account?<span className="text-myblue ml-2 underline cursor-pointer" onClick={()=>setLogged(true)}>Login</span></p>
              }
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
