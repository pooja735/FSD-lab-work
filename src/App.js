// import './App.css';
// import ArmstrongChecker from './components/ArmstrongChecker';
// import NaturalNumbers from './components/NaturalNumber';
// import FactorialCalculator from './components/FactorialCalculator';
// import GreatestOfThreeNumbers from './components/GreatestOfThreeNumbers';
// import InterviewQuestion from './components/InterviewQuestion';

// function App() {
//   return (
//     <div className="App">
//       <ArmstrongChecker/>
//       <NaturalNumbers count={10} />
//       <FactorialCalculator/>
//       <GreatestOfThreeNumbers/>
//       <InterviewQuestion/>
//     </div>
//   );
// }

// export default App;
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import './App.css';
import { TbNumbers } from "react-icons/tb";
import { RiNumbersFill } from "react-icons/ri";
import { IoMdTrophy } from "react-icons/io";
import { FaBowlingBall } from "react-icons/fa";
// Import your components
import ArmstrongChecker from './components/ArmstrongChecker';
import NaturalNumbers from './components/NaturalNumber';
import FactorialCalculator from './components/FactorialCalculator';
import GreatestOfThreeNumbers from './components/GreatestOfThreeNumbers';
import InterviewQuestion from './components/InterviewQuestion';

// Home/Landing Page Component
const HomePage = () => {
  const components = [
    {
      name: 'Armstrong Checker',
      path: '/armstrong-checker',
      description: 'Check if a number is an Armstrong number',
      icon:<TbNumbers />
    },
    {
      name: 'Natural Numbers',
      path: '/natural-numbers',
      description: 'Display first N natural numbers',
      icon: <RiNumbersFill />
    },
    {
      name: 'Factorial Calculator',
      path: '/factorial-calculator',
      description: 'Calculate factorial of a number',
      icon: '÷'
    },
    {
      name: 'Greatest of Three',
      path: '/greatest-of-three',
      description: 'Find the greatest among three numbers',
      icon: <IoMdTrophy />
    },
    {
      name: 'Ball Box Game',
      path: '/ball-box-game',
      description: 'Practice coding interview questions',
      icon: <FaBowlingBall/>
    }
  ];

  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 0 0 0' }}>
      <header style={{ textAlign: 'left', marginBottom: '24px' }}>
        <h1 style={{ fontSize: '2.2rem', color: '#e5e7eb', marginBottom: '6px', letterSpacing: '-0.5px' }}>
          ✨ React Lab Hub
        </h1>
        <p style={{ fontSize: '1rem', color: '#94a3b8' }}>
          Pick a card to try each feature
        </p>
      </header>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '22px',
        marginBottom: '24px'
      }}>
        {components.map((component, index) => (
          <Link
            key={index}
            to={component.path}
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <div style={{
              background: 'linear-gradient(180deg, rgba(17,24,39,0.9), rgba(15,23,42,0.92))',
              borderRadius: '16px',
              padding: '22px',
              color: '#e5e7eb',
              textAlign: 'left',
              transition: 'transform 0.25s ease, box-shadow 0.25s ease',
              cursor: 'pointer',
              border: '1px solid rgba(99,102,241,0.25)',
              boxShadow: '0 18px 40px rgba(0,0,0,0.35)'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 26px 56px rgba(99,102,241,0.25)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 18px 40px rgba(0,0,0,0.35)';
            }}
          >
            <div style={{ fontSize: '2rem', marginBottom: '10px' }}>
              {component.icon}
            </div>
            <h3 style={{ margin: '0 0 6px 0', fontSize: '1.15rem', fontWeight: 600 }}>
              {component.name}
            </h3>
            <p style={{ margin: 0, opacity: 0.9, fontSize: '0.9rem', color: '#94a3b8' }}>
              {component.description}
            </p>
          </div>
          </Link>
        ))}
      </div>

      <footer style={{
        textAlign: 'left',
        padding: '18px 0',
        borderTop: '1px solid rgba(148,163,184,0.2)',
        color: '#94a3b8'
      }}>
        <p>Built with React Router • Dive into any card!</p>
      </footer>
    </div>
  );
};

// Navigation Component
const Navigation = () => {
  return (
    <aside style={{
      position: 'fixed',
      top: 0,
      left: 0,
      height: '100vh',
      width: '240px',
      background: 'linear-gradient(180deg, rgba(2,6,23,0.85), rgba(2,6,23,0.95))',
      borderRight: '1px solid rgba(99,102,241,0.25)',
      padding: '20px 16px',
      boxShadow: '0 0 40px rgba(0,0,0,0.35)',
      zIndex: 200
    }}>
      <Link to="/" style={{ textDecoration: 'none', color: '#e5e7eb', fontSize: '1.1rem', fontWeight: 700, letterSpacing: '-0.2px', display: 'block', marginBottom: '16px' }}>
        ✨ Lab Hub
      </Link>
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <Link to="/armstrong-checker" style={navLinkStyle}>Armstrong</Link>
        <Link to="/natural-numbers" style={navLinkStyle}>Natural Numbers</Link>
        <Link to="/factorial-calculator" style={navLinkStyle}>Factorial</Link>
        <Link to="/greatest-of-three" style={navLinkStyle}>Greatest</Link>
        <Link to="/ball-box-game" style={navLinkStyle}>Ball Box Game</Link>
      </nav>
    </aside>
  );
};

const navLinkStyle = {
  textDecoration: 'none',
  color: '#22d3ee',
  fontSize: '0.98rem',
  fontWeight: '600',
  padding: '10px 12px',
  borderRadius: '8px',
  background: 'rgba(30,41,59,0.6)',
  border: '1px solid rgba(99,102,241,0.25)',
  transition: 'all 0.2s ease'
};

// Page Wrapper Component
const PageWrapper = ({ children, title }) => {
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <div style={{
        background: 'white',
        borderRadius: '15px',
        padding: '30px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        minHeight: '60vh'
      }}>
        <div style={{ marginBottom: '20px' }}>
          <Link 
            to="/" 
            style={{
              color: '#667eea',
              textDecoration: 'none',
              fontSize: '14px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px'
            }}
          >
            ← Back to Dashboard
          </Link>
        </div>
        {children}
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <div className="App" style={{ minHeight: '100vh' }}>
        <Navigation />
        <div style={{ marginLeft: '240px', minHeight: '100vh', background: 'radial-gradient(800px 600px at 60% 20%, rgba(167,139,250,0.12), transparent 40%)' }}>
          <Routes>
          {/* Home/Dashboard Route */}
          <Route path="/" element={<HomePage />} />
          
          {/* Component Routes */}
          <Route 
            path="/armstrong-checker" 
            element={
              <PageWrapper title="Armstrong Checker">
                <ArmstrongChecker />
              </PageWrapper>
            } 
          />
          
          <Route 
            path="/natural-numbers" 
            element={
              <PageWrapper title="Natural Numbers">
                <NaturalNumbers count={10} />
              </PageWrapper>
            } 
          />
          
          <Route 
            path="/factorial-calculator" 
            element={
              <PageWrapper title="Factorial Calculator">
                <FactorialCalculator />
              </PageWrapper>
            } 
          />
          
          <Route 
            path="/greatest-of-three" 
            element={
              <PageWrapper title="Greatest of Three Numbers">
                <GreatestOfThreeNumbers />
              </PageWrapper>
            } 
          />
          
          <Route 
            path="/ball-box-game" 
            element={
              <PageWrapper title="Interview Questions">
                <InterviewQuestion />
              </PageWrapper>
            } 
          />
          
          {/* Catch-all route - redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;