import React, { useState } from 'react';

function FactorialCalculator() {
  const [number, setNumber] = useState('');
  const [factorialResult, setFactorialResult] = useState(null);

  // You can choose either iterative or recursive factorial function
  const calculateFactorial = (n) => {
    if (n < 0) {
      return "Factorial is not defined for negative numbers.";
    }
    if (n === 0 || n === 1) {
      return 1;
    }
    let result = 1;
    for (let i = 2; i <= n; i++) {
      result *= i;
    }
    return result;
  };

  const handleCalculate = () => {
    const num = parseInt(number);
    if (!isNaN(num)) {
      setFactorialResult(calculateFactorial(num));
    } else {
      setFactorialResult("Please enter a valid number.");
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch', maxWidth: 560 }}>
      <h2 style={{ marginTop: 0, marginBottom: '12px', textAlign: 'left' }}>Factorial Calculator</h2>
      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
        placeholder="Enter a number"
        style={{ width: '100%' }}
      />
      <button onClick={handleCalculate} style={{ alignSelf: 'flex-start' }}>Calculate</button>
      {factorialResult !== null && (
        <p style={{ marginTop: '12px', fontWeight: 600 }}>Factorial: {factorialResult}</p>
      )}
    </div>
  );
}

export default FactorialCalculator;