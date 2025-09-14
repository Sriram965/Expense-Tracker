import React, { useContext, useEffect,useState } from "react";
import AllIncomes from "./AllIncomes";
import { AuthContext } from "../../context/AuthContext";
import { axiosInstance } from "../../utils/axiosInstance";
import { apiPaths } from "../../utils/apiPaths";

function Income() {
  const [incomes, setIncomes] = useState([]);

  const {token}=useContext(AuthContext);

  async function getAllIncomes() {
    try {
      const { data } = await axiosInstance.get(apiPaths.income.all, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (data.success) {
        setIncomes(data.incomes);
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      console.log(err.message);
    }
  }

  useEffect(()=>{
    getAllIncomes();
  },[token]);

  //if(!incomes) return <p>Incomes data is  loading</p>

  return (
    <div>
      <div className="flex justify-between mb-6 p-4 shadow-xl rounded-lg">
        <div>
           <p className="text-xl text-gray-800  font-large">Income Overview</p>
           <p className="text-base text-gray-400 mt-2">Track your earning over time and analyze your income trends</p>
        </div>
        
        <button className="rounded-xl font-mono text-violet-900 bg-violet-100 px-4 py-2 cursor-pointer">Add Income</button>
      </div>
      <div>
        <AllIncomes incomes={incomes} />
      </div>
    </div>
  );
}

export default Income;
