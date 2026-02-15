import React, { useState } from "react";
import ExpenseSummary from "./ExpenseSummary";
import ExpenseChart from "./ExpenseChart";
import ExpenseForm from "./ExpenseForm";
import ExpenseList from "./ExpenseList";

const Dashboard = () => {
  const [expenses, setExpenses] = useState([]);

  const addExpense = (expense) => {
    setExpenses((prev) => [...prev, expense]);
  };

  return (
    <div className="space-y-8">
      <ExpenseSummary expenses={expenses} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ExpenseChart expenses={expenses} />
        </div>

        <div>
          <ExpenseForm addExpense={addExpense} />
        </div>
      </div>

      <ExpenseList expenses={expenses} />
    </div>
  );
};

export default Dashboard;
