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
      <div>
        <AllIncomes incomes={incomes} />
      </div>
    </div>
  );
}

export default Income;
