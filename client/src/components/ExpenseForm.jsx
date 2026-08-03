import { useState } from 'react';

const CATEGORIES = ['Food', 'Transport', 'Bills', 'Shopping', 'Health', 'Other'];

export default function ExpenseForm({ onAdd }) {
  const [form, setForm] = useState({ title: '', amount: '', category: 'Food', note: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      // amount comes in as a string from the input, convert to Number
      await onAdd({ ...form, amount: Number(form.amount) });
      setForm({ title: '', amount: '', category: 'Food', note: '' }); // reset form
    } catch (err) {
      // Show the backend's actual validation message (e.g. "Amount cannot be negative")
      setError(err.response?.data?.message || 'Failed to add expense');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="expense-form">
      <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
      <input name="amount" type="number" placeholder="Amount" value={form.amount} onChange={handleChange} required />
      <select name="category" value={form.category} onChange={handleChange}>
        {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
      </select>
      <input name="note" placeholder="Note (optional)" value={form.note} onChange={handleChange} />
      <button type="submit">Add Expense</button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}