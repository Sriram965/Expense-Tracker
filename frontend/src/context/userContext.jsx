import { Children, createContext, useContext, useEffect, useState } from "react";
import {toast} from "react-toastify";
import { axiosInstance } from "../utils/axiosInstance";
import { apiPaths } from "../utils/apiPaths";
import { AuthContext } from "./AuthContext";

export const UserContext=createContext();

export const UserContextProvider=({children})=>{
    const [user,setUser]=useState(null);
    const {token}=useContext(AuthContext);

    async function getUserData(){
        console.log("hello")
        try{
            const {data}=await axiosInstance.get(apiPaths.user.getProfile,{
            headers:{
              Authorization:`Bearer ${token}`
            }
          });
            console.log(data);
            if(data.success){
               toast.success(data.message);
               setUser(data.user);
            }else{
               toast.error(data.message);
            }
        }catch(err){
            toast.error("")
        }
    }
    
    useEffect(()=>{
        async function getUserData2(){
            if(token)await getUserData();
        }
        getUserData2();
    },[token])

    return (<UserContext.Provider value={{user,setUser,getUserData}}>
        {!user ? <p>user data is loading....</p> : children}
    </UserContext.Provider>)
}
