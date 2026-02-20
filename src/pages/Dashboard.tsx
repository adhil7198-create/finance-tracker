import SummaryCards from '../components/Dashboard/SummaryCards';
import CategoryChart from '../components/Dashboard/CategoryChart';
import MonthlyChart from '../components/Dashboard/MonthlyChart';
import RecentTransactions from '../components/Dashboard/RecentTransactions';
import styles from '../components/Dashboard/Dashboard.module.css';

import { useExpenses } from '../context/ExpenseContext';

export default function Dashboard() {
    const { loading } = useExpenses();

    if (loading) {
        return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading dashboard...</div>;
    }

    return (
        <div>
            <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem', fontWeight: 600 }}>Dashboard</h2>
            <SummaryCards />
            <div className={styles.chartsGrid}>
                <CategoryChart />
                <MonthlyChart />
            </div>
            <div style={{ marginTop: '2rem' }}>
                <RecentTransactions />
            </div>
        </div>
    );
}
