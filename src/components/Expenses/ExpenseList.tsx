import { useExpenses } from '../../context/ExpenseContext';
import styles from './ExpenseList.module.css';

export default function ExpenseList() {
    const { expenses, deleteExpense, loading, error } = useExpenses();

    if (loading) {
        return <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>Loading expenses...</div>;
    }

    if (error) {
        return <div className="card" style={{ textAlign: 'center', padding: '3rem', color: 'var(--danger)' }}>Error: {error}</div>;
    }

    if (expenses.length === 0) {
        return (
            <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                <p style={{ color: 'var(--text-secondary)' }}>No expenses recorded yet.</p>
            </div>
        );
    }

    return (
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
                    {expenses.map(exp => (
                        <tr key={exp.id}>
                            <td style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{new Date(exp.date).toLocaleDateString()}</td>
                            <td style={{ fontWeight: 500 }}>{exp.category}</td>
                            <td style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{exp.note || '-'}</td>
                            <td style={{ fontWeight: 600 }}>₹{exp.amount.toFixed(2)}</td>
                            <td>
                                <button
                                    onClick={() => deleteExpense(exp.id)}
                                    className="btn-danger"
                                    aria-label="Delete transaction"
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
