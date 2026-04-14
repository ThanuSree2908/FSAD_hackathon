import React, { useState } from "react";
import { useSavings } from "../context/SavingsContext";

export const Savings = () => {
  const { savingsGoals, addGoal, updateGoal, deleteGoal, addFundsToGoal, budgets, setBudget, deleteBudget } = useSavings();

  const [newGoalName, setNewGoalName] = useState("");
  const [newGoalTarget, setNewGoalTarget] = useState("");

  const [fundAmount, setFundAmount] = useState<{ [key: string]: string }>({});

  const [budgetCategory, setBudgetCategory] = useState("");
  const [budgetLimit, setBudgetLimit] = useState("");

  const handleCreateGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoalName || !newGoalTarget) return;
    addGoal({
      name: newGoalName,
      targetAmount: Number(newGoalTarget),
    });
    setNewGoalName("");
    setNewGoalTarget("");
  };

  const handleAddFunds = (id: string) => {
    const amount = Number(fundAmount[id]);
    if (amount && amount > 0) {
      addFundsToGoal(id, amount);
      setFundAmount((prev) => ({ ...prev, [id]: "" }));
    }
  };

  const handleSetBudget = (e: React.FormEvent) => {
    e.preventDefault();
    if (!budgetCategory || !budgetLimit) return;
    setBudget(budgetCategory, Number(budgetLimit));
    setBudgetCategory("");
    setBudgetLimit("");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold text-gray-900">Savings & Budgets</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Savings Goals Section */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Savings Goals</h2>
            
            <form onSubmit={handleCreateGoal} className="mb-8 flex gap-4 items-end">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Goal Name</label>
                <input
                  type="text"
                  value={newGoalName}
                  onChange={(e) => setNewGoalName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="e.g. Vacation"
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Target (₹)</label>
                <input
                  type="number"
                  value={newGoalTarget}
                  onChange={(e) => setNewGoalTarget(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="50000"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition"
              >
                Add Goal
              </button>
            </form>

            <div className="space-y-6">
              {savingsGoals.length === 0 ? (
                <p className="text-gray-500">No savings goals yet. Create one above!</p>
              ) : (
                savingsGoals.map((goal) => {
                  const progress = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
                  return (
                    <div key={goal.id} className="border border-gray-200 p-4 rounded-xl">
                      <div className="flex justify-between items-center mb-2">
                        <h3 className="font-semibold text-lg">{goal.name}</h3>
                        <button
                          onClick={() => deleteGoal(goal.id)}
                          className="text-red-500 text-sm hover:text-red-700"
                        >
                          Delete
                        </button>
                      </div>
                      <div className="flex justify-between text-sm text-gray-600 mb-1">
                        <span>₹{goal.currentAmount} saved</span>
                        <span>Goal: ₹{goal.targetAmount}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
                        <div
                          className="bg-green-500 h-2.5 rounded-full"
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                      <div className="flex gap-2">
                        <input
                          type="number"
                          placeholder="Amount"
                          value={fundAmount[goal.id] || ""}
                          onChange={(e) => setFundAmount({ ...fundAmount, [goal.id]: e.target.value })}
                          className="px-3 py-1 border border-gray-300 rounded-lg outline-none w-32"
                        />
                        <button
                          onClick={() => handleAddFunds(goal.id)}
                          className="px-4 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                        >
                          Add Funds
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Category Budgets Section */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Category Budgets</h2>
            
            <form onSubmit={handleSetBudget} className="mb-8 flex gap-4 items-end">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <input
                  type="text"
                  value={budgetCategory}
                  onChange={(e) => setBudgetCategory(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="e.g. Food"
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Monthly Limit (₹)</label>
                <input
                  type="number"
                  value={budgetLimit}
                  onChange={(e) => setBudgetLimit(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="5000"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition"
              >
                Set
              </button>
            </form>

            <div className="space-y-4">
              {budgets.length === 0 ? (
                <p className="text-gray-500">No budgets set. Set limits to get notifications.</p>
              ) : (
                budgets.map((b) => (
                  <div key={b.category} className="flex justify-between items-center border-b border-gray-100 pb-2">
                    <span className="font-medium text-gray-700">{b.category}</span>
                    <div className="flex items-center gap-4">
                      <span className="text-gray-600">₹{b.limit}</span>
                      <button
                        onClick={() => deleteBudget(b.category)}
                        className="text-red-500 text-sm hover:text-red-700"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
