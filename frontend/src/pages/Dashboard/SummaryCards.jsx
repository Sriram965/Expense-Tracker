import React from 'react'
import { FaMoneyBillWave, FaMoneyCheckAlt, FaWallet } from "react-icons/fa";


export default function SummaryCards({totalIncome,totalExpense}) {
  return (
    <div>
       <div className='grid grid-cols-3 gap-10'>
        <div className="flex gap-6  justify-center items-center shadow-xl p-4 rounded-lg">
           <div className='flex items-center justify-center w-16 h-16 bg-violet-400  rounded-full'><FaWallet className='text-2xl  text-white'/></div>
           <div className='text-xl font-medium'>
            <p className="font-light">Total Amount</p>
            <p>{totalIncome-totalExpense}/-</p>
           </div>
        </div>
        <div className=" flex gap-6  justify-center items-center shadow-xl p-4 rounded-lg">
           <div className='flex items-center justify-center w-16 h-16 bg-green-400  rounded-full'><FaMoneyBillWave className='text-2xl  text-white'/></div>
           <div className='text-xl font-medium'>
            <p className="font-light">Total Income</p>
            <p>{totalIncome}/-</p>
           </div>
        </div>
        <div className=" flex gap-6  justify-center items-center shadow-xl p-4 rounded-lg">
           <div className='flex items-center justify-center w-16 h-16 bg-red-400  rounded-full'><FaMoneyCheckAlt className='text-2xl  text-white'/></div>
           <div className='text-xl font-medium'>
            <p className="font-light">Total Expense</p>
            <p>{totalExpense}/-</p>
           </div>
        </div>
      </div>
    </div>
  )
}
