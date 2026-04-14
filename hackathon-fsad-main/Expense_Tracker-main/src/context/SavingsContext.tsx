import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface SavingsGoal {
    id: string;
    name: string;
    targetAmount: number;
    currentAmount: number;
}

export interface Budget {
    category: string;
    limit: number;
}

interface SavingsContextType {
    savingsGoals: SavingsGoal[];
    budgets: Budget[];
    addGoal: (goal: Omit<SavingsGoal, 'id' | 'currentAmount'>) => void;
    updateGoal: (id: string, updatedGoal: Partial<SavingsGoal>) => void;
    deleteGoal: (id: string) => void;
    addFundsToGoal: (id: string, amount: number) => void;
    setBudget: (category: string, limit: number) => void;
    getBudgetForCategory: (category: string) => number | undefined;
    deleteBudget: (category: string) => void;
}

const SavingsContext = createContext<SavingsContextType | undefined>(undefined);

export const SavingsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [savingsGoals, setSavingsGoals] = useState<SavingsGoal[]>(() => {
        const saved = localStorage.getItem('savingsGoals');
        return saved ? JSON.parse(saved) : [];
    });

    const [budgets, setBudgets] = useState<Budget[]>(() => {
        const saved = localStorage.getItem('budgets');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('savingsGoals', JSON.stringify(savingsGoals));
    }, [savingsGoals]);

    useEffect(() => {
        localStorage.setItem('budgets', JSON.stringify(budgets));
    }, [budgets]);

    const addGoal = (goal: Omit<SavingsGoal, 'id' | 'currentAmount'>) => {
        const newGoal: SavingsGoal = {
            ...goal,
            id: Date.now().toString(),
            currentAmount: 0,
        };
        setSavingsGoals((prev: SavingsGoal[]) => [...prev, newGoal]);
    };

    const updateGoal = (id: string, updatedGoal: Partial<SavingsGoal>) => {
        setSavingsGoals((prev: SavingsGoal[]) => prev.map((goal: SavingsGoal) => goal.id === id ? { ...goal, ...updatedGoal } : goal));
    };

    const deleteGoal = (id: string) => {
        setSavingsGoals((prev: SavingsGoal[]) => prev.filter((goal: SavingsGoal) => goal.id !== id));
    };

    const addFundsToGoal = (id: string, amount: number) => {
        setSavingsGoals((prev: SavingsGoal[]) => prev.map((goal: SavingsGoal) => {
            if (goal.id === id) {
                return { ...goal, currentAmount: goal.currentAmount + amount };
            }
            return goal;
        }));
    };

    const setBudget = (category: string, limit: number) => {
        setBudgets((prev: Budget[]) => {
            const existing = prev.find((b: Budget) => b.category === category);
            if (existing) {
                return prev.map((b: Budget) => b.category === category ? { ...b, limit } : b);
            }
            return [...prev, { category, limit }];
        });
    };

    const getBudgetForCategory = (category: string) => {
        return budgets.find((b: Budget) => b.category === category)?.limit;
    };

    const deleteBudget = (category: string) => {
        setBudgets((prev: Budget[]) => prev.filter((b: Budget) => b.category !== category));
    };

    return (
        <SavingsContext.Provider value={{ 
            savingsGoals, budgets, addGoal, updateGoal, deleteGoal, addFundsToGoal, setBudget, getBudgetForCategory, deleteBudget
        }}>
            {children}
        </SavingsContext.Provider>
    );
};

export const useSavings = () => {
    const context = useContext(SavingsContext);
    if (!context) {
        throw new Error("useSavings must be used within a SavingsProvider");
    }
    return context;
};
