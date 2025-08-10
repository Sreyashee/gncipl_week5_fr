import React, { useState } from 'react';
import {
  PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer
} from 'recharts';
import './Charts.css';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AA66CC', '#FF4444'];

const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

// Sample income per month (replace with actual user input if stored)
const monthlyIncome = {
  0: 30000, 1: 30000, 2: 30000, 3: 30000, 4: 30000, 5: 30000,
  6: 30000, 7: 30000, 8: 30000, 9: 30000, 10: 30000, 11: 30000
};

const Charts = ({ expenses = [] }) => {
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());

  // Filter expenses by selected month
  const filteredExpenses = expenses.filter((exp) => {
    const expDate = new Date(exp.date);
    return expDate.getMonth() === selectedMonth;
  });

  // Aggregate by category
  const categoryTotals = {};
  filteredExpenses.forEach((exp) => {
    categoryTotals[exp.category] = (categoryTotals[exp.category] || 0) + exp.amount;
  });

  const categoryData = Object.entries(categoryTotals).map(([category, amount]) => ({
    name: category,
    value: amount
  }));

  // Monthly expense and savings data
  const monthlyData = monthNames.map((name, index) => {
    const monthlyTotal = expenses
      .filter((exp) => new Date(exp.date).getMonth() === index)
      .reduce((acc, curr) => acc + curr.amount, 0);
    const income = monthlyIncome[index] || 0;
    return {
      month: name,
      expense: monthlyTotal,
      savings: Math.max(income - monthlyTotal, 0)
    };
  });

  return (
    <div className="charts-container">
      <h2>Category-wise Expense Analysis</h2>
      <select
        className="month-selector"
        value={selectedMonth}
        onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
      >
        {monthNames.map((month, index) => (
          <option key={index} value={index}>
            {month}
          </option>
        ))}
      </select>

      {categoryData.length === 0 ? (
        <p className="no-data">No expenditures to show for {monthNames[selectedMonth]}</p>
      ) : (
        <div className="chart-visuals">
          <div className="chart-box">
            <PieChart width={300} height={300}>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </div>

          <div className="chart-box">
            <ResponsiveContainer width={300} height={300}>
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#00C49F" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* New Monthly Bar Graphs */}
      <h2>Monthly Expense & Savings Overview</h2>
      <div className="monthly-bar-graphs">
        <div className="chart-box">
          <h3>Expenses Per Month</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="expense" fill="#FF4444" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-box">
          <h3>Savings Per Month</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="savings" fill="#00C49F" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Charts;
