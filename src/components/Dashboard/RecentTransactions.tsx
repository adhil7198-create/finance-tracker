import { useExpenses } from '../../context/ExpenseContext';
import styles from './Dashboard.module.css';

export default function RecentTransactions() {
    const { expenses } = useExpenses();

    const sortedExpenses = [...expenses].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    const recent = sortedExpenses.slice(0, 5);

    return (
        <div className={styles.chartContainer}>
            <h3 className={styles.chartTitle}>Recent Transactions</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
                {recent.map((exp, i) => (
                    <li key={exp.id} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        padding: '0.75rem 0',
                        borderBottom: i < recent.length - 1 ? '1px solid var(--border)' : 'none'
                    }}>
                        <div>
                            <div style={{ fontWeight: 500 }}>{exp.category}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                                {new Date(exp.date).toLocaleDateString()}
                                {exp.note && <span style={{ marginLeft: '0.5rem', fontStyle: 'italic' }}>- {exp.note}</span>}
                            </div>
                        </div>
                        <div style={{ fontWeight: 600 }}>₹{exp.amount.toFixed(2)}</div>
                    </li>
                ))}
                {recent.length === 0 && <p style={{ color: 'var(--text-secondary)', textAlign: 'center', marginTop: '1rem' }}>No transactions yet.</p>}
            </ul>
        </div>
    );
}
