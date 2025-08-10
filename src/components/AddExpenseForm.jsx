import { useState } from 'react';
import axios from 'axios';
import { FaRegCalendarAlt, FaTags, FaMoneyBillWave, FaPen } from 'react-icons/fa';

const AddExpenseForm = ({ onAdd, darkMode = true }) => {
  const [form, setForm] = useState({ title: '', amount: '', category: '', date: '' });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const res = await axios.post('https://gncipl-week5.onrender.com/api/expenses', form);
    onAdd(res.data);
    setForm({ title: '', amount: '', category: '', date: '' });
  };

  const inputStyle = {
    ...styles.input,
    backgroundColor: darkMode ? '#121212' : '#fff',
      color: darkMode ? '#fff' : '#000',
      border: darkMode ? '1px solid #444' : '1px solid #ccc',
    '::placeholder': {
      color: darkMode ? '#fff' : '#red',
    }
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <div style={styles.inputGroup}>
        <FaPen style={styles.icon} />
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Title"
          style={inputStyle}
        />
      </div>

      <div style={styles.inputGroup}>
        <FaMoneyBillWave style={styles.icon} />
        <input
          name="amount"
          type="number"
          value={form.amount}
          onChange={handleChange}
          placeholder="Amount"
          style={inputStyle}
        />
      </div>

      <div style={styles.inputGroup}>
        <FaTags style={styles.icon} />
        <select
        name="category"
        value={form.category}
        onChange={handleChange}
        style={inputStyle}
      >
        <option value="" disabled>Select Category</option>
        <option value="Food & Groceries">Food & Groceries</option>
        <option value="Transport">Transport</option>
        <option value="Rent">Rent</option>
        <option value="Water/Electricity Bill">Water/Electricity Bill</option>
        <option value="Medicines">Medicines</option>
        <option value="Education">Education</option>
        <option value="Entertainment">Entertainment</option>
        <option value="Miscellaneous">Miscellaneous</option>
      </select>
    </div>


      <div style={styles.inputGroup}>
        <FaRegCalendarAlt style={styles.icon} />
        <input
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          style={inputStyle}
        />
      </div>

      <button type="submit" style={styles.button}> Add</button>
    </form>
  );
};

const styles = {
  form: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px',
    alignItems: 'center',
  },
  inputGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flex: '1 1 180px',
  },

  input: {
    flex: '1',
    padding: '10px',
    borderRadius: '10px',
    border: '2px solid',
    outline: 'none',
    fontSize: '14px',
  },
  icon: {
    color: '#b47e7eff',
    fontSize: '16px',
  },
  button: {
    padding: '12px 30px',
    backgroundColor: '#c97d6dff',
    border: 'none',
    borderRadius: '10px',
    color: '#fff',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: '0.3s',
    marginLeft: '400px',
  },
};

export default AddExpenseForm;
