import './App.css';
import { useState, useEffect } from 'react';
import { getExpenses, createExpense, deleteExpense } from './api';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const fetchExpenses = async () => {
    try {
      const res = await getExpenses();
      setExpenses(res.data);
      setLoadError('');
    } catch (err) {
      setLoadError('Could not reach the server. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []); // empty array = run once when component mounts

  const handleAdd = async (data) => {
    await createExpense(data); // if this throws, ExpenseForm catches it
    await fetchExpenses(); // refresh the list
  };

  const handleDelete = async (id) => {
    await deleteExpense(id);
    await fetchExpenses();
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="app">
      <h1>Expense Tracker</h1>
      {loadError && <p className="error">{loadError}</p>}
      <ExpenseForm onAdd={handleAdd} />
      <ExpenseList expenses={expenses} onDelete={handleDelete} />
    </div>
  );
}

export default App;