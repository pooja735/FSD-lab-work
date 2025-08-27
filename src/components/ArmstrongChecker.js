// ...existing code...
import React, { useState, useEffect } from "react";

function ArmstrongChecker() {
  const [number, setNumber] = useState("");
  const [isArmstrong, setIsArmstrong] = useState(null);

  useEffect(() => {
    setIsArmstrong(null); // Reset result when number changes
  }, [number]);

  const checkArmstrong = () => {
    const num = parseInt(number, 10);
    const digits = number.length;
    let sum = 0;
    let temp = num;
    while (temp > 0) {
      sum += Math.pow(temp % 10, digits);
      temp = Math.floor(temp / 10);
    }
    setIsArmstrong(sum === num);
  };

  const handleInputChange = (e) => {
    setNumber(e.target.value);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch', maxWidth: 560 }}>
      <h2 style={{ marginTop: 0, marginBottom: '12px', textAlign: 'left' }}>Armstrong Checker</h2>
      <input
        type="number"
        value={number}
        onChange={handleInputChange}
        placeholder="Enter a number"
        style={{ width: '100%' }}
      />
      <button onClick={checkArmstrong} style={{ alignSelf: 'flex-start' }}>Check</button>
      {isArmstrong !== null && (
        <div style={{ marginTop: '12px', fontWeight: 600 }}>
          {isArmstrong
            ? `${number} is an Armstrong number!`
            : `${number} is not an Armstrong number.`}
        </div>
      )}
    </div>
  );
}

export default ArmstrongChecker;
