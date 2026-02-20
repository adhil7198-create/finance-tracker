import ExpenseForm from '../components/Expenses/ExpenseForm';

export default function AddExpense() {
    return (
        <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem', fontWeight: 600 }}>Add New Expense</h2>
            <ExpenseForm />
        </div>
    );
}
