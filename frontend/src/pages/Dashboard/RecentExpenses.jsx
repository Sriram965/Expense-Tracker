import React from "react";
import { NavLink } from "react-router-dom";
import moment from "moment";

export default function RecentExpenses({ expenses }) {
  return (
    <div className="p-4 shadow-xl rounded-lg min-h-[450px]">
      <div className="flex justify-between">
        <p className="font-semibold text-lg">Recent expenses</p>
        <NavLink to="/expense" className="bg-gray-100 rounded-md  px-3 py-1">
          View All
        </NavLink>
      </div>
      <div className="mt-6">
        {expenses.slice(0,5).map((expense, index) => {
          const formattedDate=moment(expense.date).format("DD MMM YYYY")
          return (
            <div
              key={index}
              className="flex gap-2 items-center rounded-xl border border-stone-300 mb-4 px-4 py-2"
            >
              <div className="w-12 h-12  text-2xl bg-gray-100 text-center p-2">{expense.icon || "🗂️"}</div>
              <div className="flex-1 flex justify-between items-center ">
                <div>
                  <p>{expense.category}</p>
                  <p>{formattedDate}</p>
                </div>
                <p className={`bg-red-100 px-2 py-1 rounded-lg`}>{"-"}{expense.amount}/- {"📉"}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
