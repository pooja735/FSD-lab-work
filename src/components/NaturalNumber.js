import React from 'react';
function NaturalNumbers({ count }) {
  const numbers = [];
  for (let i = 1; i <= count; i++) {
    numbers.push(i);
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch', maxWidth: 560 }}>
      <h2 style={{ marginTop: 0, marginBottom: '12px', textAlign: 'left' }}>Natural Numbers up to {count}</h2>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(56px, 1fr))', gap: '8px', width: '100%' }}>
        {numbers.map((number) => (
          <li key={number} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(148,163,184,0.35)', borderRadius: '8px', textAlign: 'center', padding: '8px 0', color: '#e5e7eb' }}>{number}</li>
        ))}
      </ul>
    </div>
  );
}

export default NaturalNumbers;