import React from "react";
import { NavLink } from "react-router-dom";
import moment from "moment";
import ShowTransactions from "../ShowTransactions";

export default function RecentIncomes({ incomes }) {
  return (
    <div className="p-4 shadow-xl rounded-lg min-h-[450px]">
      <div className="flex justify-between">
        <p className="font-semibold text-lg">Recent Incomes</p>
        <NavLink to="/income" className="bg-gray-100 rounded-md  px-3 py-1">
          View All
        </NavLink>
      </div>
      <div className="mt-6">
        <ShowTransactions transactions={incomes} />
      </div>
    </div>
  );
}
