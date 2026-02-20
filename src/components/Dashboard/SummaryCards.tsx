import { useExpenses } from '../../context/ExpenseContext';
import styles from './Dashboard.module.css';

export default function SummaryCards() {
    const { expenses } = useExpenses();

    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    const currentMonthExpenses = expenses.filter(expense => {
        const date = new Date(expense.date);
        return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
    });

    const totalSpent = currentMonthExpenses.reduce((sum, item) => sum + item.amount, 0);
    const transactionCount = currentMonthExpenses.length;

    // Find top category
    const categoryTotals: Record<string, number> = {};
    currentMonthExpenses.forEach(exp => {
        categoryTotals[exp.category] = (categoryTotals[exp.category] || 0) + exp.amount;
    });

    let topCategory = '-';
    let maxAmount = 0;
    Object.entries(categoryTotals).forEach(([cat, amount]) => {
        if (amount > maxAmount) {
            maxAmount = amount;
            topCategory = cat;
        }
    });

    return (
        <div className={styles.summaryGrid}>
            <div className={styles.summaryCard}>
                <div className={styles.cardLabel}>Total Spent</div>
                <div className={styles.cardValue}>₹{totalSpent.toFixed(2)}</div>
                <div className={styles.cardSub}>This Month</div>
            </div>

            <div className={styles.summaryCard}>
                <div className={styles.cardLabel}>Transactions</div>
                <div className={styles.cardValue}>{transactionCount}</div>
                <div className={styles.cardSub}>This Month</div>
            </div>

            <div className={styles.summaryCard}>
                <div className={styles.cardLabel}>Top Category</div>
                <div className={styles.cardValue} style={{ fontSize: '1.5rem' }}>{topCategory}</div>
                <div className={styles.cardSub}>₹{maxAmount.toFixed(2)}</div>
            </div>
        </div>
    );
}
