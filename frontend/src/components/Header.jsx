import React, { useContext } from 'react'
import { FaSignOutAlt } from 'react-icons/fa'
import { NavLink } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext.jsx'

export default function Header() {
  const {setToken}=useContext(AuthContext);
  return (
    <div>
      <div className=' h-[80px] rounded-lg mb-2 flex items-center justify-between px-6'>
        <p className=' font-large text-4xl px-4 py-2 border-b border-b-gray-3   00 text-myblue border border-gray-300 rounded-full '>Expense tracker</p>
        <NavLink to="/login" className='text-white bg-myblue px-5 py-1 rounded-full  cursor-pointer flex gap-2 items-center' onClick={()=>{localStorage.removeItem("token");setToken(null)}}><FaSignOutAlt /><span className='text-xl' >Logout</span></NavLink>
      </div>
    </div>
  )
}
