import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const SimpleHome = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');

  const handleStart = () => {
    if (name.trim()) {
      navigate('/subjects');
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0A0E27',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem'
    }}>
      <div style={{ maxWidth: '500px', width: '100%', textAlign: 'center' }}>
        {/* Brain icon */}
        <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>🧠</div>

        {/* Title */}
        <h1 style={{
          fontSize: '3rem',
          fontWeight: 'bold',
          background: 'linear-gradient(135deg, #00D9FF 0%, #FF6B35 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '0.5rem'
        }}>
          BRAINWAVE
        </h1>

        <p style={{ color: '#9CA3AF', fontSize: '1.125rem', marginBottom: '2rem' }}>
          Rotterdam street style learning
        </p>

        {/* Card */}
        <div style={{
          background: '#151B3B',
          padding: '2rem',
          borderRadius: '1rem',
          border: '1px solid rgba(255,255,255,0.1)'
        }}>
          <h2 style={{ color: 'white', fontSize: '1.5rem', marginBottom: '1.5rem' }}>
            Yo, wat is je naam?
          </h2>

          <input
            type="text"
            placeholder="Je naam..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleStart()}
            autoFocus
            style={{
              width: '100%',
              padding: '0.75rem 1rem',
              fontSize: '1rem',
              background: '#1E2749',
              border: '2px solid rgba(0,217,255,0.3)',
              borderRadius: '0.5rem',
              color: 'white',
              marginBottom: '1.5rem',
              outline: 'none'
            }}
          />

          <button
            onClick={handleStart}
            disabled={!name.trim()}
            style={{
              width: '100%',
              padding: '0.75rem 1.5rem',
              fontSize: '1rem',
              fontWeight: '600',
              background: !name.trim() ? '#333' : 'linear-gradient(to right, #00D9FF, #004E89)',
              color: 'white',
              border: 'none',
              borderRadius: '0.75rem',
              cursor: !name.trim() ? 'not-allowed' : 'pointer',
              transition: 'transform 0.2s',
              opacity: !name.trim() ? 0.5 : 1
            }}
            onMouseOver={(e) => {
              if (name.trim()) {
                e.currentTarget.style.transform = 'scale(1.05)';
              }
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            Let's Go! ✨
          </button>

          {/* Features */}
          <div style={{ marginTop: '2rem', textAlign: 'left' }}>
            {[
              { icon: '⚡', text: 'AI-powered quizzen' },
              { icon: '🏆', text: 'Verdien badges & XP' },
              { icon: '👥', text: 'Squad mode met vrienden' },
            ].map((feature, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  color: '#9CA3AF',
                  marginBottom: '0.75rem'
                }}
              >
                <span style={{ color: '#00D9FF', fontSize: '1.25rem' }}>{feature.icon}</span>
                <span>{feature.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
