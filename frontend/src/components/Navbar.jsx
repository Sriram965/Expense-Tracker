import React, { useContext } from 'react'
import { navItemsData } from '../utils/data';
import {NavLink} from "react-router-dom";
import { UserContext } from '../context/userContext';

export default function Navbar() {
  const {user}=useContext(UserContext);


  return (
    <div className='p-6'>
       <div className='pb-2 border-b border-b-gray-200  mb-7 flex flex-col items-center'>
         <img src={user.image} alt='user image' className='w-36 mb-4'/>
         <p className='text-center text-3xl text-gray-600'>{user.name}</p>
       </div>
       <div className='flex flex-col gap-7'>
        { 
          navItemsData.map((item,index)=>{
            return(
              <NavLink to={`${item.path}`} className={({isActive})=>`flex items-center gap-3 p-3 rounded-lg ${isActive?"bg-violet-600 text-white":""}`}>
                <p >{<item.icon  className='text-2xl'/>}</p>
                <p className='text-lg'>{item.name}</p> 
              </NavLink>)
          })
        }
       </div>
    </div>
  )
}
