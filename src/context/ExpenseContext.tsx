import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { supabase } from '../lib/supabase';
import type { Expense } from '../types';

interface ExpenseContextType {
    expenses: Expense[];
    addExpense: (expense: Omit<Expense, 'id'>) => Promise<void>;
    deleteExpense: (id: string) => Promise<void>;
    loading: boolean;
    error: string | null;
}

const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined);

export function ExpenseProvider({ children }: { children: ReactNode }) {
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchExpenses();
    }, []);

    const fetchExpenses = async () => {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('expenses')
                .select('*')
                .order('date', { ascending: false });

            if (error) throw error;
            setExpenses(data || []);
        } catch (err: any) {
            console.error('Error fetching expenses:', err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const addExpense = async (expense: Omit<Expense, 'id'>) => {
        try {
            const { data, error } = await supabase
                .from('expenses')
                .insert([expense])
                .select()
                .single();

            if (error) throw error;
            setExpenses((prev) => [data, ...prev]);
        } catch (err: any) {
            console.error('Error adding expense:', err);
            setError(err.message);
        }
    };

    const deleteExpense = async (id: string) => {
        try {
            const { error } = await supabase
                .from('expenses')
                .delete()
                .eq('id', id);

            if (error) throw error;
            setExpenses((prev) => prev.filter((exp) => exp.id !== id));
        } catch (err: any) {
            console.error('Error deleting expense:', err);
            setError(err.message);
        }
    };

    return (
        <ExpenseContext.Provider value={{ expenses, addExpense, deleteExpense, loading, error }}>
            {children}
        </ExpenseContext.Provider>
    );
}

export function useExpenses() {
    const context = useContext(ExpenseContext);
    if (context === undefined) {
        throw new Error('useExpenses must be used within an ExpenseProvider');
    }
    return context;
}
