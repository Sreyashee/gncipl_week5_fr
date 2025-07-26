import { useState } from 'react';
import axios from 'axios';

const AddExpenseForm = () => {
  const [form, setForm] = useState({ title: '', amount: '', category: '', date: '' });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/expenses', form);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="title" onChange={handleChange} />
      <input name="amount" onChange={handleChange} />
      <input name="category" onChange={handleChange} />
      <input name="date" type="date" onChange={handleChange} />
      <button type="submit">Add</button>
    </form>
  );
};

export default AddExpenseForm;
