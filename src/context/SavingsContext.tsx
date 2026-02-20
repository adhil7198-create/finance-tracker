import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { supabase } from '../lib/supabase';
import type { Saving } from '../types';

interface SavingsContextType {
    savings: Saving[];
    addSaving: (saving: Omit<Saving, 'id'>) => Promise<void>;
    deleteSaving: (id: string) => Promise<void>;
    loading: boolean;
    error: string | null;
}

const SavingsContext = createContext<SavingsContextType | undefined>(undefined);

export function SavingsProvider({ children }: { children: ReactNode }) {
    const [savings, setSavings] = useState<Saving[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchSavings();
    }, []);

    const fetchSavings = async () => {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('savings')
                .select('*')
                .order('date', { ascending: false });

            if (error) throw error;
            setSavings(data || []);
        } catch (err: any) {
            console.error('Error fetching savings:', err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const addSaving = async (saving: Omit<Saving, 'id'>) => {
        try {
            const { data, error } = await supabase
                .from('savings')
                .insert([saving])
                .select()
                .single();

            if (error) throw error;
            setSavings((prev) => [data, ...prev]);
        } catch (err: any) {
            console.error('Error adding saving:', err);
            setError(err.message);
        }
    };

    const deleteSaving = async (id: string) => {
        try {
            const { error } = await supabase
                .from('savings')
                .delete()
                .eq('id', id);

            if (error) throw error;
            setSavings((prev) => prev.filter((sav) => sav.id !== id));
        } catch (err: any) {
            console.error('Error deleting saving:', err);
            setError(err.message);
        }
    };

    return (
        <SavingsContext.Provider value={{ savings, addSaving, deleteSaving, loading, error }}>
            {children}
        </SavingsContext.Provider>
    );
}

export function useSavings() {
    const context = useContext(SavingsContext);
    if (context === undefined) {
        throw new Error('useSavings must be used within a SavingsProvider');
    }
    return context;
}
