import { NavLink } from 'react-router-dom';
import { PieChart, PlusCircle, History } from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar() {
    return (
        <nav className={styles.navbar}>
            <div className={styles.titleContainer}>
                <h1 className={styles.title}>LedgerLite</h1>
            </div>

            <NavLink
                to="/"
                className={({ isActive }) =>
                    `${styles.navLink} ${isActive ? styles.active : ''}`
                }
            >
                <PieChart size={24} />
                <span className={styles.label}>Dashboard</span>
            </NavLink>

            <NavLink
                to="/add"
                className={({ isActive }) =>
                    `${styles.navLink} ${isActive ? styles.active : ''}`
                }
            >
                <PlusCircle size={24} />
                <span className={styles.label}>Add Expense</span>
            </NavLink>

            <NavLink
                to="/history"
                className={({ isActive }) =>
                    `${styles.navLink} ${isActive ? styles.active : ''}`
                }
            >
                <History size={24} />
                <span className={styles.label}>History</span>
            </NavLink>

            <NavLink
                to="/savings"
                className={({ isActive }) =>
                    `${styles.navLink} ${isActive ? styles.active : ''}`
                }
            >
                <PieChart size={24} color="#10b981" />
                <span className={styles.label}>Savings</span>
            </NavLink>
        </nav>
    );
}
