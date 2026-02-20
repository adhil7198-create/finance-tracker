import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useExpenses } from '../../context/ExpenseContext';
import styles from './Dashboard.module.css';

export default function MonthlyChart() {
    const { expenses } = useExpenses();

    const data = [];
    for (let i = 5; i >= 0; i--) {
        const d = new Date();
        d.setMonth(d.getMonth() - i);
        const label = d.toLocaleString('default', { month: 'short' });
        const fullYear = d.getFullYear();
        const monthIndex = d.getMonth();

        // Find expenses matching this month/year
        const total = expenses.reduce((sum, exp) => {
            const expDate = new Date(exp.date);
            if (expDate.getMonth() === monthIndex && expDate.getFullYear() === fullYear) {
                return sum + exp.amount;
            }
            return sum;
        }, 0);

        data.push({ name: label, amount: total });
    }

    return (
        <div className={styles.chartContainer}>
            <h3 className={styles.chartTitle}>Monthly Trend</h3>
            <div style={{ width: '100%', height: 300 }}>
                <ResponsiveContainer>
                    <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                        <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value}`} />
                        <Tooltip
                            formatter={(value: any) => [`₹${Number(value).toFixed(2)}`, 'Spent']}
                            cursor={{ fill: 'transparent' }}
                        />
                        <Bar dataKey="amount" fill="#3b82f6" radius={[4, 4, 0, 0]} maxBarSize={50} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
