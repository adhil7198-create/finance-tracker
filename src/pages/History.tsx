import ExpenseList from '../components/Expenses/ExpenseList';

export default function History() {
    return (
        <div>
            <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem', fontWeight: 600 }}>Transaction History</h2>
            <ExpenseList />
        </div>
    );
}
