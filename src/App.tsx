import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Dashboard from './pages/Dashboard';
import AddExpense from './pages/AddExpense';
import History from './pages/History';
import { ExpenseProvider } from './context/ExpenseContext';
import { SavingsProvider } from './context/SavingsContext';
import Savings from './pages/Savings';

function App() {
  return (
    <ExpenseProvider>
      <SavingsProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Dashboard />} />
              <Route path="add" element={<AddExpense />} />
              <Route path="history" element={<History />} />
              <Route path="savings" element={<Savings />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </SavingsProvider>
    </ExpenseProvider>
  );
}

export default App;
