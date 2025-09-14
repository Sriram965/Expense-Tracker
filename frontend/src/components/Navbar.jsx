import React, { useContext } from 'react'
import { navItemsData } from '../utils/data';
import {NavLink} from "react-router-dom";
import { UserContext } from '../context/userContext';
import axios from 'axios';
import { axiosInstance } from '../utils/axiosInstance';
import { apiPaths } from '../utils/apiPaths';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';

export default function Navbar() {
  const {user,getUserData}=useContext(UserContext);
  const {token}=useContext(AuthContext);
  

  async function handleChange(e){
      console.log(e.target.files);
      const formData=new FormData();
      formData.append("image",e.target.files[0]);
      try{
         const {data} = await axiosInstance.post(apiPaths.user.uploadImage,formData,{
            headers:{
              Authorization:`Bearer ${token}`
            }
          });
          console.log(data);
          if(data.success){
            toast.success(data.message);
            await getUserData();
          }
      }catch(err){
        console.log(err.message);
      }
  }


  return (
    <div className='h-screen  top-0 p-6 flex flex-col shadow-3xl'>
       <div className='pb-2 border-b border-b-gray-200  mb-7 flex flex-col items-center'>
         <img src={user.image} alt='user image' className='w-36 mb-4 rounded-full'/>
         <label>
          <input  type='file' hidden onChange={handleChange}/><p className='bg-gray-100 rounded-full px-3 py-1 text-base cursor-pointer'>Upload photo</p>
         </label>
         <p className='text-center text-xl text-gray-600'>{user.name}</p>
       </div>
       <div className='grow flex flex-col gap-4'>
        { 
          navItemsData.map((item,index)=>{
            return(
              <NavLink key={index} to={`${item.path}`} className={({isActive})=>`flex items-center gap-3 px-4 py-2 rounded-lg ${isActive?"bg-violet-600 text-white":""}`}>
                <p >{<item.icon  className='text-lg'/>}</p>
                <p className='text-lg'>{item.name}</p> 
              </NavLink>)
          })
        }
       </div>
    </div>
  )
}
