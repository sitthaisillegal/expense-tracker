export default function ExpenseList({ expenses, onDelete }) {
  if (expenses.length === 0) return <p>No expenses yet.</p>;

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div>
      <h3>Total: Rs. {total.toFixed(2)}</h3>
      <table>
        <thead>
          <tr><th>Title</th><th>Amount</th><th>Category</th><th>Date</th><th></th></tr>
        </thead>
        <tbody>
          {expenses.map((e) => (
            <tr key={e._id}>
              <td>{e.title}</td>
              <td>Rs. {e.amount}</td>
              <td>{e.category}</td>
              <td>{new Date(e.date).toLocaleDateString()}</td>
              <td><button onClick={() => onDelete(e._id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}