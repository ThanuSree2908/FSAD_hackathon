import { useSavings } from '../context/SavingsContext';
import { useExpense } from '../context/ExpenseContext';

export const FinancialProgress = () => {
    const { savingsGoals, budgets } = useSavings();
    const { activeExpenses } = useExpense();

    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    // Calculate category spending for the current month
    const categorySpending: Record<string, number> = {};
    activeExpenses.forEach(exp => {
        const d = new Date(exp.date);
        if (d.getMonth() === currentMonth && d.getFullYear() === currentYear) {
            categorySpending[exp.category] = (categorySpending[exp.category] || 0) + exp.amount;
        }
    });

    if (savingsGoals.length === 0 && budgets.length === 0) {
        return null;
    }

    return (
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-8 border border-gray-300">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Financial Progress</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Savings Goals Overview */}
                {savingsGoals.length > 0 && (
                    <div>
                        <h3 className="text-lg font-medium text-gray-800 mb-4">Savings Goals</h3>
                        <div className="space-y-4">
                            {savingsGoals.slice(0, 3).map(goal => {
                                const progress = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
                                return (
                                    <div key={goal.id}>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="font-medium text-gray-700">{goal.name}</span>
                                            <span className="text-gray-500">{Math.round(progress)}%</span>
                                        </div>
                                        <div className="w-full bg-gray-200 rounded-full h-2">
                                            <div
                                                className="bg-green-500 h-2 rounded-full"
                                                style={{ width: `${progress}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* Bugdets Overview */}
                {budgets.length > 0 && (
                    <div>
                        <h3 className="text-lg font-medium text-gray-800 mb-4">Monthly Budgets</h3>
                        <div className="space-y-4">
                            {budgets.map(b => {
                                const spent = categorySpending[b.category] || 0;
                                const progress = Math.min((spent / b.limit) * 100, 100);
                                const isWarning = progress >= 80 && progress < 100;
                                const isBreached = progress >= 100;
                                
                                let barColor = "bg-blue-500";
                                if (isBreached) barColor = "bg-red-500";
                                else if (isWarning) barColor = "bg-yellow-500";

                                return (
                                    <div key={b.category}>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="font-medium text-gray-700">{b.category}</span>
                                            <span className={isBreached ? "text-red-600 font-semibold" : "text-gray-500"}>
                                                ₹{spent} / ₹{b.limit}
                                            </span>
                                        </div>
                                        <div className="w-full bg-gray-200 rounded-full h-2 relative">
                                            <div
                                                className={`${barColor} h-2 rounded-full transition-all`}
                                                style={{ width: `${progress}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
