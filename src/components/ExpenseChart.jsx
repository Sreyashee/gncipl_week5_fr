// frontend/src/components/ExpenseChart.jsx
import { useEffect, useState } from 'react';
import axios from 'axios';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#9C27B0', '#FF4444'];

const ExpenseChart = () => {
  const [expenses, setExpenses] = useState([]);
  const [budget, setBudget] = useState(5000); // Example budget value

  useEffect(() => {
    const fetchExpenses = async () => {
      const res = await axios.get('https://gncipl-week5.onrender.com/api/expenses');
      setExpenses(res.data);
    };
    fetchExpenses();
  }, []);

  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
  const grouped = expenses.reduce((acc, e) => {
    acc[e.category] = acc[e.category] ? acc[e.category] + e.amount : e.amount;
    return acc;
  }, {});

  const pieData = Object.entries(grouped).map(([category, amount]) => ({ name: category, value: amount }));
  const barData = [{ name: 'Budget', amount: budget }, { name: 'Spent', amount: totalSpent }];

  return (
    <div className="chart-section">
      <h2>Expense Analytics</h2>

      <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap' }}>
        <div style={{ width: '400px', height: '300px' }}>
          <h3>Spending by Category</h3>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div style={{ width: '400px', height: '300px' }}>
          <h3>Budget vs Spending</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="amount" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ marginTop: '20px', textAlign: 'center' }}>
        {totalSpent >= budget * 0.9 ? (
          <p style={{ color: 'red', fontWeight: 'bold' }}>⚠️ Warning: You've spent {((totalSpent / budget) * 100).toFixed(0)}% of your budget!</p>
        ) : (
          <p style={{ color: 'green' }}>✅ You're within your monthly budget.</p>
        )}
      </div>
    </div>
  );
};

export default ExpenseChart;
