import React, { useContext, useEffect,useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import { axiosInstance } from "../../utils/axiosInstance";
import { apiPaths } from "../../utils/apiPaths";
import AllExpenses from "./AllExpenses";

function Expense() {
  const [expenses, setExpenses] = useState([]);

  const {token}=useContext(AuthContext);

  async function getAllExpenses() {
    try {
      const { data } = await axiosInstance.get(apiPaths.expense.all, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (data.success) {
        setExpenses(data.expenses);
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      console.log(err.message);
    }
  }

  useEffect(()=>{
    getAllExpenses();
  },[token]);

  //if(!expenses) return <p>expenses data is  loading</p>

  return (
    <div>
      <div>
        <div className="min-h-screen">
          <AllExpenses expenses={expenses} />
        </div>  
      </div>
    </div>
  );
}

export default Expense;
