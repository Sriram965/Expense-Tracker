import React from "react";
import { NavLink } from "react-router-dom";
import moment from "moment";

export default function RecentTransactions({ recentTransactions }) {
  return (
    <div className="p-4 shadow-xl rounded-lg min-h-[450px]">
      <div className="flex justify-between">
        <p className="font-semibold text-lg">Recent Transactions</p>
        <NavLink to="/expense" className="bg-gray-100 rounded-md  px-3 py-1">
          View All
        </NavLink>
      </div>
      <div className="mt-6">
        {recentTransactions.map((transaction, index) => {
            const formattedDate=moment(transaction.date).format("DD MMM YYYY")
          return (
            <div
              key={index}
              className="flex gap-2 items-center rounded-xl border border-stone-300 mb-4 px-4 py-2"
            >
              <div className="w-12 h-12  text-2xl bg-gray-100 text-center p-2">{transaction.icon || "🗂️"}</div>
              <div className="flex-1 flex justify-between items-center ">
                <div>
                  <p>{transaction.source || transaction.category}</p>
                  <p>{formattedDate}</p>
                </div>
                <p className={`${transaction.source ? "bg-green-100" : "bg-red-100"} px-2 py-1 rounded-lg`}>{transaction.source?"+":"-"}{transaction.amount}/- {transaction.source?"📈":"📉"}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
