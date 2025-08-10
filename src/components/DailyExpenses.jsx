import React, { useState } from 'react';
import './DailyExpenses.css';
import axios from 'axios';

const DailyExpenses = ({ expenses = [], onDelete, theme, onEdit }) => {
  const [editId, setEditId] = useState(null);
  const [editedExpense, setEditedExpense] = useState({
    title: '',
    date: '',
    amount: '',
    category: '',
  });

  const handleEditClick = (expense) => {
    setEditId(expense._id);
    setEditedExpense({
      title: expense.title,
      date: expense.date?.substring(0, 10),
      amount: expense.amount,
      category: expense.category,
    });
  };

  const handleSaveEdit = async () => {
    try {
      const res = await axios.put(`https://gncipl-week5.onrender.com/api/expenses/${editId}`, editedExpense);
      onEdit(res.data); // update in parent state
      setEditId(null); // exit edit mode
    } catch (err) {
      console.error("Edit failed:", err);
    }
  };

  const handleChange = (e) => {
    setEditedExpense({ ...editedExpense, [e.target.name]: e.target.value });
  };

  return (
    <div
      className="daily-expense-section"
      style={{ backgroundColor: theme.cardBackground }}
    >
      {expenses.length === 0 ? (
        <p className="empty-message" style={{ color: theme.subtext }}>
          No expenses recorded yet.
        </p>
      ) : (
        <div className="daily-expense-grid">
          {expenses.map((exp) => (
            <div
              className="expense-card"
              key={exp._id}
              style={{ backgroundColor: "#dfb9b9ff", color: "#444" }}
            >
              {editId === exp._id ? (
                <form
className="edit-expense-form"
  onSubmit={(e) => {
    e.preventDefault();
    handleSaveEdit();
  }}>

                  
                  <input
                    type="text"
                    name="title"
                    value={editedExpense.title}
                    onChange={handleChange}
                  />
                  <input
                    type="date"
                    name="date"
                    value={editedExpense.date}
                    onChange={handleChange}
                  />
                  <input
                    type="number"
                    name="amount"
                    value={editedExpense.amount}
                    onChange={handleChange}
                  />
                  <input
                    type="text"
                    name="category"
                    value={editedExpense.category}
                    onChange={handleChange}
                  />
                  <button onClick={handleSaveEdit} class="save-button">Save</button>
                  <button onClick={() => setEditId(null)} class="cancel-button">Cancel</button>
                </form>
              ) : (
                <>
                  <h2><strong>{exp.title}</strong></h2>
                  <p><strong>Date:</strong> {exp.date?.substring(0, 10)}</p>
                  <p><strong>Amount:</strong> ₹{parseFloat(exp.amount).toFixed(2)}</p>
                  <p><strong>Category:</strong> {exp.category}</p>

                  <button
                    className="delete-expense-button"
                    onClick={() => onDelete(exp._id)}
                  >
                    Delete
                  </button>
                  <button
                    className="edit-expense-button"
                    onClick={() => handleEditClick(exp)}
                  >
                    Edit
                  </button>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DailyExpenses;
