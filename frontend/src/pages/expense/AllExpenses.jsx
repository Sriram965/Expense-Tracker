import React from "react";
import { NavLink } from "react-router-dom";
import moment from "moment";
import ShowTransactions from "../ShowTransactions";

export default function AllExpenses({ expenses }) {
  return (
    <div className="p-4 shadow-xl rounded-lg min-h-[450px]">
      <div className="flex justify-between">
        <p className="font-semibold text-lg">All Expenses</p>
        <button  className="bg-gray-100 rounded-md  px-3 py-1">
          Download
        </button>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-6">
        <ShowTransactions transactions={expenses} />
      </div>
    </div>
  );
}
