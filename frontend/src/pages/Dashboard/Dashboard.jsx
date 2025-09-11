import React, { useContext, useEffect,useState } from 'react';
import {toast} from "react-toastify"
import { apiPaths } from '../../utils/apiPaths';
import { axiosInstance } from '../../utils/axiosInstance';
import { UserContext } from '../../context/userContext';
import SummaryCards from './SummaryCards';
import RecentTransactions from './RecentTransactions';
import RecentIncomes from './RecentIncomes';
import RecentExpenses from './RecentExpenses';

const Dashboard = () => {

  const [dashboardData,setDashboardData]=useState(null);
  const {user}=useContext(UserContext);

  async function getDashboardData(){
    try{
        const {data} =await axiosInstance.get(apiPaths.dashboard.all);
        if(data.success){
            setDashboardData(data);
        }else{
          toast.error(data.message);
        }
    }catch(err){
      toast.error(err.message);
    }
  }

  useEffect(()=>{
    getDashboardData();
  },[user])

  if(!dashboardData) return <p>dashboard Data is loading..</p>

  return (
    <div className=''>
      <SummaryCards totalIncome={dashboardData.totalIncome} totalExpense={dashboardData.totalExpense}/>
      <div className='grid grid-cols-2 gap-4 mt-6'>
          <RecentTransactions recentTransactions={dashboardData.recent5Transactions}/>
      </div>
      <div className='grid grid-cols-2 gap-4 mt-6'>
          <div></div>
          <RecentIncomes incomes={dashboardData.last60DaysIncomes}/>
      </div>
      <div className='grid grid-cols-2 gap-4 mt-6'>
          <RecentExpenses expenses={dashboardData.last30DaysExpenses}/>
      </div>
    </div>
  )
}

export default Dashboard
