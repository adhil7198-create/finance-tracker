import { useState } from 'react';
import { useSavings } from '../context/SavingsContext';
import styles from '../components/Expenses/ExpenseList.module.css'; // Reuse table styles

export default function Savings() {
    const { savings, addSaving, deleteSaving, loading } = useSavings();
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('General');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [note, setNote] = useState('');

    const handleAdd = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!amount) return;
        await addSaving({ amount: parseFloat(amount), category, date, note });
        setAmount('');
        setNote('');
    };

    const totalSavings = savings.reduce((sum, item) => sum + item.amount, 0);

    if (loading) return <div style={{ padding: '2rem' }}>Loading savings...</div>;

    return (
        <div>
            <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem', fontWeight: 600 }}>Savings</h2>

            <div className="card" style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Total Savings: ₹{totalSavings.toFixed(2)}</h3>
                <form onSubmit={handleAdd} style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', alignItems: 'end' }}>
                    <div>
                        <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.25rem' }}>Amount</label>
                        <input
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            className="input-field"
                            placeholder="0.00"
                            step="0.01"
                            required
                        />
                    </div>
                    <div>
                        <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.25rem' }}>Category</label>
                        <input
                            type="text"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="input-field"
                            placeholder="e.g. Emergency Fund"
                        />
                    </div>
                    <div>
                        <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.25rem' }}>Date</label>
                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="input-field"
                        />
                    </div>
                    <div>
                        <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.25rem' }}>Note</label>
                        <input
                            type="text"
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            className="input-field"
                            placeholder="Optional"
                        />
                    </div>
                    <button type="submit" className="btn-primary" style={{ height: '42px' }}>Add Saving</button>
                </form>
            </div>

            <div className={styles.tableContainer}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Category</th>
                            <th>Note</th>
                            <th>Amount</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {savings.map(sav => (
                            <tr key={sav.id}>
                                <td>{new Date(sav.date).toLocaleDateString()}</td>
                                <td>{sav.category}</td>
                                <td>{sav.note || '-'}</td>
                                <td style={{ fontWeight: 600, color: 'var(--success)' }}>+₹{sav.amount.toFixed(2)}</td>
                                <td>
                                    <button onClick={() => deleteSaving(sav.id)} className="btn-danger">Delete</button>
                                </td>
                            </tr>
                        ))}
                        {savings.length === 0 && (
                            <tr>
                                <td colSpan={5} style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>No savings entries yet.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
