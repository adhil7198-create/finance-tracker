import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES } from '../../types';
import type { Category } from '../../types';
import { useExpenses } from '../../context/ExpenseContext';
import styles from './ExpenseForm.module.css';

export default function ExpenseForm() {
    const { addExpense } = useExpenses();
    const navigate = useNavigate();
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState<Category>(CATEGORIES[0]);
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [note, setNote] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!amount) return;

        addExpense({
            amount: parseFloat(amount),
            category,
            date,
            note
        });

        navigate('/');
    };

    return (
        <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.group}>
                <label htmlFor="amount" className={styles.label}>Amount</label>
                <input
                    id="amount"
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    step="0.01"
                    required
                    className="input-field"
                    autoFocus
                />
            </div>

            <div className={styles.group}>
                <label htmlFor="category" className={styles.label}>Category</label>
                <select
                    id="category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Category)}
                    className="input-field"
                >
                    {CATEGORIES.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>
            </div>

            <div className={styles.group}>
                <label htmlFor="date" className={styles.label}>Date</label>
                <input
                    id="date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="input-field"
                />
            </div>

            <div className={styles.group}>
                <label htmlFor="note" className={styles.label}>Note (Optional)</label>
                <input
                    id="note"
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="What was this for?"
                    className="input-field"
                />
            </div>

            <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                Add Expense
            </button>
        </form>
    );
}
