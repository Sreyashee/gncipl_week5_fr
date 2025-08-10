import React, { useEffect, useState } from 'react';
import axios from 'axios';
import AddExpenseForm from './components/AddExpenseForm.jsx';
import DailyExpenses from './components/DailyExpenses.jsx';
import MonthlySummary from './components/MonthlySummary.jsx';
import Charts from './components/Charts.jsx';
import TripPlanner from './components/TripPlanner.jsx';

const App = () => {
  const [expenses, setExpenses] = useState([]);
  const [darkMode, setDarkMode] = useState(true);
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      const fetchExpenses = async () => {
        const res = await axios.get('https://gncipl-week5.onrender.com/api/expenses');
        setExpenses(res.data);
      };
      fetchExpenses();
    }
  }, [isAuthenticated]);

  const addExpense = (newExpense) => {
    setExpenses((prev) => [...prev, newExpense]);
  };

  const handleEditExpense = (updated) => {
    setExpenses((prev) =>
      prev.map((exp) => (exp._id === updated._id ? updated : exp))
    );
  };

  const handleDeleteExpense = async (id) => {
    try {
      await axios.delete(`https://gncipl-week5.onrender.com/api/expenses/${id}`);
      setExpenses((prev) => prev.filter((e) => e._id !== id));
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    try {
      const url = isLogin
        ? 'https://gncipl-week5.onrender.com/api/auth/login'
        : 'https://gncipl-week5.onrender.com/api/auth/signup';
      const payload = isLogin
        ? { email, password }
        : { name, email, password };

      const response = await axios.post(url, payload);
      alert(`${isLogin ? 'Login' : 'Signup'} successful`);
      setIsAuthenticated(true);
    } catch (err) {
      alert(err.response?.data?.message || 'Auth failed');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setName('');
    setEmail('');
    setPassword('');
  };

  const theme = darkMode ? styles.dark : styles.light;

  if (!isAuthenticated) {
    return (
      <div style={{ ...styles.home, backgroundColor: theme.background, color: theme.text }}>
        <div style={{ ...styles.container, backgroundColor: theme.card }}>
          <h2>{isLogin ? 'Login' : 'Signup'}</h2>
          <form onSubmit={handleAuth} style={styles.authForm}>
            {!isLogin && (
              <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                style={styles.input}
              />
            )}
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={styles.input}
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={styles.input}
            />
            <button type="submit" style={styles.submitButton}>
              {isLogin ? 'Login' : 'Signup'}
            </button>
          </form>
          <p>
            {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
            <span style={styles.link} onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? 'Signup' : 'Login'}
            </span>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ ...styles.home, backgroundColor: theme.background }}>
      <div style={{ ...styles.container, backgroundColor: theme.card, color: theme.text }}>
        <button style={styles.toggleButton} onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? '🌞 Light Mode' : '🌙 Dark Mode'}
        </button>


        <header style={styles.header}>
          <h1 style={{ ...styles.title, color: theme.title }}> Expense Tracker</h1>
          <p style={{ ...styles.subtitle, color: theme.subtext }}>Track your daily and monthly spending</p>
        </header>

        <div style={{ ...styles.card, backgroundColor: theme.innerCard }}>
          <h2>Add New Expense</h2>
          <AddExpenseForm onAdd={addExpense} />
        </div>

        <div style={{ ...styles.card, backgroundColor: theme.innerCard }}>
          <h2>Daily Expenses</h2>
          <DailyExpenses
            expenses={expenses}
            onDelete={handleDeleteExpense}
            onEdit={handleEditExpense}
            theme={theme}
          />
        </div>

        <div style={{ ...styles.card, backgroundColor: theme.innerCard }}>
          <h2>Monthly Summary</h2>
          <MonthlySummary expenses={expenses} darkMode={darkMode} />
        </div>

        <div style={{ ...styles.card, backgroundColor: theme.innerCard }}>
          <h2>Spending Charts</h2>
          <Charts expenses={expenses} />
        </div>
                <div style={{ ...styles.card, backgroundColor: theme.innerCard }}>
          <h2>Plan your next trip</h2>
          <TripPlanner />
        </div>
      </div>
    </div>
  );
};

const styles = {
  home: {
    minHeight: '100vh',
    padding: '40px',
    transition: 'background-color 0.3s ease',
  },
  container: {
    maxWidth: '900px',
    margin: 'auto',
    padding: '30px',
    borderRadius: '16px',
    transition: 'all 0.3s ease',
    boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
  },
  header: {
    textAlign: 'center',
    marginBottom: '30px',
  },
  title: {
    fontSize: '36px',
    margin: '0',
  },
  subtitle: {
    fontSize: '18px',
  },
  card: {
    padding: '20px',
    marginBottom: '25px',
    borderRadius: '12px',
    transition: 'background-color 0.3s ease',
  },
  toggleButton: {
    backgroundColor: '#444',
    color: '#fff',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '8px',
    marginBottom: '10px',
    cursor: 'pointer',
    float: 'right',
  },
  logoutButton: {
    backgroundColor: '#ac2927ff',
    color: '#fff',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '8px',
    marginBottom: '20px',
    cursor: 'pointer',
    float: 'right',
    marginRight: '10px',
  },
  input: {
    width: '100%',
    padding: '10px',
    margin: '10px 0',
    borderRadius: '8px',
    border: '1px solid #ccc',
    fontSize: '16px',
  },
  submitButton: {
    width: '100%',
    padding: '10px',
    backgroundColor: '#007BFF',
    color: '#fff',
    fontSize: '16px',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    marginTop: '10px',
  },
  link: {
    color: '#ffffffff',
    cursor: 'pointer',
    textDecoration: 'underline',
  },
  authForm: {
    display: 'flex',
    flexDirection: 'column',
  },
dark: {
  background: '#121212',        // main page background
  card: '#1e1e1e',               // container background
  innerCard: '#242424',          // inner sections background
  text: '#e0e0e0',                // primary text color
  subtext: '#a0a0a0',             // secondary text
  title: '#ffffff',               // headings
},
light: {
  background: '#f5f5f5',          // main page background
  card: '#ffffff',                // container background
  innerCard: '#fafafa',           // inner sections background
  text: '#212121',                // primary text color
  subtext: '#555555',              // secondary text
  title: '#000000',                // headings
},

};

export default App;
