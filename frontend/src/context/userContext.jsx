import { Children, createContext, useEffect, useState } from "react";
import {toast} from "react-toastify";
import { axiosInstance } from "../utils/axiosInstance";
import { apiPaths } from "../utils/apiPaths";

export const UserContext=createContext();

export const UserContextProvider=({children})=>{
    const [user,setUser]=useState(null);

    async function getUserData(){
        try{
            const {data}=await axiosInstance.get(apiPaths.user.getProfile);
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
        getUserData();
    },[user])

    return (<UserContext.Provider value={{user,setUser}}>
        {!user ? <p>user data is loading....</p> : children}
    </UserContext.Provider>)
}
