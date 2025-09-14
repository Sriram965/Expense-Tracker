import React from "react";
import moment from "moment";

export default function ShowTransactions({transactions}) {
  return (
    <>
      {transactions.map((transaction, index) => {
        const formattedDate = moment(transaction.date).format("DD MMM YYYY");
        return (
          <div
            key={index}
            className="flex gap-2 items-center rounded-xl border border-stone-300 mb-4 px-4 py-2"
          >
            <div className="w-12 h-12  text-2xl bg-gray-100 text-center rounded-full p-2">
              {transaction.icon || "🗂️"}
            </div>
            <div className="flex-1 flex justify-between items-center ">
              <div>
                <p>{transaction.source || transaction.category}</p>
                <p>{formattedDate}</p>
              </div>
              <p
                className={`${
                  transaction.source ? "bg-green-100" : "bg-red-100"
                } px-2 py-1 rounded-lg`}
              >
                {transaction.source ? "+" : "-"}
                {transaction.amount}/- {transaction.source ? "📈" : "📉"}
              </p>
            </div>
          </div>
        );
      })}
    </>
  );
}
