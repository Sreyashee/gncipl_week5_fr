import React, { useState } from 'react';

const TripPlanner = () => {
  const [tripTitle, setTripTitle] = useState('');
  const [budget, setBudget] = useState('');
  const [percentages, setPercentages] = useState({
    transport: '',
    food: '',
    accommodation: '',
    miscellaneous: '',
    outing: '',
  });

  const [planned, setPlanned] = useState({});
  const [actuals, setActuals] = useState({
    transport: '',
    food: '',
    accommodation: '',
    miscellaneous: '',
    outing: '',
  });

  const categories = ['transport', 'food', 'accommodation', 'miscellaneous', 'outing'];

  const handleCalculate = () => {
    const totalPercent = Object.values(percentages).reduce((acc, val) => acc + Number(val), 0);
    if (totalPercent !== 100) {
      alert('Total percentage must be 100%');
      return;
    }

    const newPlanned = {};
    for (const key of categories) {
      newPlanned[key] = ((Number(percentages[key]) / 100) * Number(budget)).toFixed(2);
    }
    setPlanned(newPlanned);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: 'auto', color: '#fff' }}>
      <h2>Trip Planner</h2>

      <input
        type="text"
        placeholder="Trip Title"
        value={tripTitle}
        onChange={(e) => setTripTitle(e.target.value)}
        style={inputStyle}
      />

      <input
        type="number"
        placeholder="Total Budget (₹)"
        value={budget}
        onChange={(e) => setBudget(e.target.value)}
        style={inputStyle}
      />

      <h3>Budget Allocation (%)</h3>
      {categories.map((cat) => (
        <div key={cat}>
          <label>{cat.charAt(0).toUpperCase() + cat.slice(1)} (%):</label>
          <input
            type="number"
            value={percentages[cat]}
            onChange={(e) =>
              setPercentages({ ...percentages, [cat]: e.target.value })
            }
            style={inputStyle}
          />
        </div>
      ))}

      <button onClick={handleCalculate} style={buttonStyle}>
        Calculate Planned Budget
      </button>

      {Object.keys(planned).length > 0 && (
        <div style={{ marginTop: '30px' }}>
          <h3>Planned Budget (₹)</h3>
          {categories.map((cat) => (
            <div key={cat} style={{ marginBottom: '10px' }}>
              <strong>{cat.charAt(0).toUpperCase() + cat.slice(1)}:</strong> ₹{planned[cat]}
            </div>
          ))}

          <h3 style={{ marginTop: '30px' }}>Enter Actual Expenses (₹)</h3>
          {categories.map((cat) => (
            <div key={cat} style={{ marginBottom: '15px' }}>
              <label>{cat.charAt(0).toUpperCase() + cat.slice(1)}:</label>
              <input
                type="number"
                placeholder="Actual Spent"
                value={actuals[cat]}
                onChange={(e) =>
                  setActuals({ ...actuals, [cat]: parseFloat(e.target.value) || 0 })
                }
                style={inputStyle}
              />

              {planned[cat] && actuals[cat] && (
                <div style={{ marginTop: '5px' }}>
                  <p style={{ margin: 0 }}>
                    {((actuals[cat] / planned[cat]) * 100).toFixed(1)}% used
                  </p>
                  <div style={progressBarContainer}>
                    <div
                      style={{
                        ...progressBarFiller,
                        width: `${Math.min((actuals[cat] / planned[cat]) * 100, 100)}%`,
                        backgroundColor:
                          actuals[cat] > planned[cat] ? '#ff4d4d' : '#4caf50',
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {Object.keys(planned).length > 0 &&
        Object.values(actuals).every((val) => val !== '') && (
          <div
            style={{
              marginTop: '40px',
              padding: '20px',
              backgroundColor: '#f0f0f0',
              borderRadius: '10px',
              color: '#000',
            }}
          >
            <h3>Trip Summary</h3>
            {(() => {
              const totalPlanned = Number(budget);
              const totalActual = Object.values(actuals).reduce(
                (acc, val) => acc + Number(val),
                0
              );
              const difference = totalPlanned - totalActual;

              return (
                <>
                  <p>
                    <strong>Total Budget:</strong> ₹{totalPlanned.toFixed(2)}
                  </p>
                  <p>
                    <strong>Total Spent:</strong> ₹{totalActual.toFixed(2)}
                  </p>
                  <p
                    style={{
                      fontWeight: 'bold',
                      color: difference >= 0 ? '#4caf50' : '#ff4d4d',
                    }}
                  >
                    {difference >= 0
                      ? `You saved ₹${difference.toFixed(2)} 🎉`
                      : `You overspent by ₹${Math.abs(difference).toFixed(2)} 💸`}
                  </p>
                </>
              );
            })()}
          </div>
        )}
    </div>
  );
};

export default TripPlanner;

// Light mode styles
const inputStyle = {
  display: 'block',
  width: '100%',
  marginBottom: '10px',
  padding: '8px',
  borderRadius: '8px',
  border: '1px solid #ccc',
  backgroundColor: '#fff',
  color: '#000',
};

const buttonStyle = {
  backgroundColor: '#4caf50',
  padding: '10px 20px',
  border: 'none',
  borderRadius: '8px',
  color: '#fff',
  cursor: 'pointer',
};

const progressBarContainer = {
  backgroundColor: '#ddd',
  height: '10px',
  borderRadius: '5px',
  overflow: 'hidden',
};

const progressBarFiller = {
  height: '100%',
  transition: 'width 0.3s ease-in-out',
};
