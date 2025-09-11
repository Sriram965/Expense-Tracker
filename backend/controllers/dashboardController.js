import { expenseModel } from "../models/ExpenseModel.js";
import { incomeModel } from "../models/IncomeModel.js";

export async function getDashboardData(req, res) {
  try {
    const { id } = req.user;
    // const incomes = await incomeModel.find({ userId: id }).sort({date:-1});
    // const expenses = await expenseModel.find({ userId: id }).sort({date:-1});

    const totalIncome =( await incomeModel.aggregate([
      {
        $match: { userId: id }
      },
      {
        $group: { _id: null,total: {$sum:"$amount"} },
      },
    ]))[0]?.total || 0;

    const totalExpense =( await expenseModel.aggregate([
      {
        $match: { userId: id }
      },
      {
        $group: { _id: null,total: {$sum:"$amount"} },
      },
    ]))[0]?.total || 0;

    const last60DaysIncomes=await incomeModel.find({
      userId:id,
      date:{$gt : new Date(Date.now()-24*60*60*60*1000)}
    }).sort({date:-1});

    const last30DaysExpenses=await expenseModel.find({
      userId:id,
      date:{$gt:new Date(Date.now()-30*24*60*60*1000)}
    }).sort({date:-1})

    //fetching last 5 transactions

    const recent5Transactions=
      [...(await incomeModel.find({userId:id}).sort({date:-1}).limit(5).lean()),
      ...(await expenseModel.find({userId:id}).sort({date:-1}).limit(5).lean())
      ].sort((a,b)=> b.date-a.date).slice(0,5)
    



    return res.json({ success: true,
          totalIncome,totalExpense,last60DaysIncomes,last30DaysExpenses,recent5Transactions
    });

  } catch (err) {
    console.log(err.message);
    return res.json({ success: false, message: err.message });
  }
}
