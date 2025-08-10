import { useState, useEffect } from 'react';
import {
  FaWallet,
  FaMoneyBillWave,
  FaPiggyBank,
  FaTags,
  FaExclamationTriangle,
} from 'react-icons/fa';

const MonthlySummary = ({ expenses }) => {
  const [monthlyIncome, setMonthlyIncome] = useState(20000);
  const [monthlyData, setMonthlyData] = useState([]);
  const [monthlyGoals, setMonthlyGoals] = useState({});
  const [darkMode, setDarkMode] = useState(false); // optional

  const allMonths = Array.from({ length: 12 }, (_, i) =>
    new Date(0, i).toLocaleString('default', { month: 'long' })
  );

  useEffect(() => {
    const grouped = {};
    expenses.forEach((expense) => {
      const date = new Date(expense.date);
      const month = date.toLocaleString('default', { month: 'long' });
      if (!grouped[month]) grouped[month] = [];
      grouped[month].push(expense);
    });

    const newMonthlyData = allMonths.map((month) => {
      const data = grouped[month] || [];
      const total = data.reduce((sum, e) => sum + parseFloat(e.amount), 0);
      const categoryBreakdown = data.reduce((acc, e) => {
        acc[e.category] = (acc[e.category] || 0) + parseFloat(e.amount);
        return acc;
      }, {});
      const savings = monthlyIncome - total;
      return {
        month,
        total,
        savings,
        hasData: data.length > 0,
        categoryBreakdown,
      };
    });

    setMonthlyData(newMonthlyData);
  }, [expenses, monthlyIncome]);

  const styles = {
    container: {
      padding: '20px',
      color: darkMode ? '#333' : '#fff',
    },
    heading: {
      fontSize: '24px',
      marginBottom: '20px',
    },
    cardGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
      gap: '20px',
    },
    card: {
      backgroundColor: darkMode ? '#dfb9b9ff' : '#444',
      borderRadius: '10px',
      padding: '20px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      border: '2px solid transparent',
    },
    cardTitle: {
      fontSize: '20px',
      marginBottom: '10px',
      color: '#fff'
    },
    cardRow: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      margin: '5px 0',
    },
    icon: {
      fontSize: '16px',
    },
    breakdownList: {
      paddingLeft: '20px',
      marginTop: '5px',
    },
    breakdownItem: {
      marginBottom: '5px',
      color: '#444'
    },
    incomeInput: {
      padding: '6px',
      fontSize: '14px',
      width: '150px',
      marginBottom: '15px',
      borderRadius: '5px',
      border: '2px solid ',
      backgroundColor: darkMode ? '#fff' : '#fff',
      color: darkMode ? '#fff' : '#712424ff'
    },
    goalInput: {
      width: '100%',
      padding: '5px',
      margin: '5px 0 10px',
      fontSize: '14px',
      borderRadius: '5px',
      border: '1px solid #712424ff',
      color: darkMode ? 'black' : '#712424ff'
    },
  };

  const monthlyBudgetLimit = 0; // Optional: customize or make dynamic

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}></h2>

      <label>

        <input
          type="number"
          value={monthlyIncome}
          onChange={(e) => setMonthlyIncome(Number(e.target.value))}
          style={styles.incomeInput}
        />
      </label>

      <div style={styles.cardGrid}>
        {monthlyData.map(({ month, total, savings, hasData, categoryBreakdown }) => {
          const goal = monthlyGoals[month] || 0;
          const goalMet = savings >= goal;
          const borderColor =
            savings >= 0
              ? goal > 0
                ? goalMet
                  ? '#73ffa6ff' // green
                  : '#f35e5eff' // red
                : '#73ffa6ff' // generic positive
              : '#f35e5eff'; // overspent

          return (
            <div key={month} style={{ ...styles.card, border: `4px solid ${borderColor}` }}>
              <h3 style={styles.cardTitle}>{month}</h3>

              <label>
                Set Goal:{' '}
                <input
                  type="number"
                  placeholder="₹"
                  value={monthlyGoals[month] || ''}
                  onChange={(e) =>
                    setMonthlyGoals((prev) => ({
                      ...prev,
                      [month]: Number(e.target.value),
                    }))
                  }
                  style={styles.goalInput}
                />
              </label>
              <p style={{ color: goalMet ? '#73ffa6ff' : '#7a2929ff', fontWeight: 'bold' }}>
  Goal {goalMet ? 'Met 🎉' : 'Not Met ❌'}
</p>

              {hasData ? (
                <>
                  <div style={styles.cardRow}>
                    <FaMoneyBillWave style={styles.icon} />
                    <span>Spent: ₹{total}</span>
                  </div>
                  <div style={styles.cardRow}>
                    <FaWallet style={styles.icon} />
                    <span>Income: ₹{monthlyIncome}</span>
                  </div>
                  <div
                    style={{
                      ...styles.cardRow,
                      color: savings < 0 ? '#712424ff' : '#73ffa6ff',
                    }}
                  >
                    <FaPiggyBank style={styles.icon} />
                    <span>Savings: ₹{savings}</span>
                  </div>

                  {parseFloat(total) > monthlyBudgetLimit && (
                    <div
                      style={{ ...styles.cardRow, color: '#712424ff', fontWeight: 'bold' }}
                    >
                      <FaExclamationTriangle
                        style={{ ...styles.icon, color: '#f87171' }}
                      />
                      <span>Over Budget Limit (₹{monthlyBudgetLimit})!</span>
                    </div>
                  )}

                  <div
                    style={{
                      ...styles.cardRow,
                      marginTop: '15px',
                      fontWeight: 'bold',
                    }}
                  >
                    <FaTags style={styles.icon} />
                    <span>Category Breakdown</span>
                  </div>
                  <ul style={styles.breakdownList}>
                    {Object.entries(categoryBreakdown).map(([cat, amt]) => (
                      <li key={cat} style={styles.breakdownItem}>
                        {cat}: ₹{amt.toFixed(2)}
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <p style={{ marginTop: '10px', color: darkMode ? '#111' : '#fff' }}>
                  Nothing to show here
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MonthlySummary;
