// frontend/src/components/ExpenseList.jsx
import { useEffect, useState } from 'react';
import axios from 'axios';

const ExpenseList = () => {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        const res = await axios.get('https://gncipl-week5.onrender.com/api/expenses');
        setExpenses(res.data);
      } catch (err) {
        console.error('Failed to fetch expenses', err);
      }
    };

    fetchExpenses();
  }, []);

  return (
    <div style={{ margin: '20px' }}>
      <h2>All Expenses</h2>
      {expenses.length === 0 ? (
        <p>No expenses added yet.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ borderBottom: '1px solid #ddd', padding: '8px' }}>Title</th>
              <th style={{ borderBottom: '1px solid #ddd', padding: '8px' }}>Amount</th>
              <th style={{ borderBottom: '1px solid #ddd', padding: '8px' }}>Category</th>
              <th style={{ borderBottom: '1px solid #ddd', padding: '8px' }}>Date</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map(exp => (
              <tr key={exp._id}>
                <td style={{ borderBottom: '1px solid #eee', padding: '8px' }}>{exp.title}</td>
                <td style={{ borderBottom: '1px solid #eee', padding: '8px' }}>₹{exp.amount}</td>
                <td style={{ borderBottom: '1px solid #eee', padding: '8px' }}>{exp.category}</td>
                <td style={{ borderBottom: '1px solid #eee', padding: '8px' }}>{new Date(exp.date).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ExpenseList;
