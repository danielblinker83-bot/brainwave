export const TestPage = () => {
  return (
    <div style={{
      background: '#0A0E27',
      color: 'white',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      padding: '2rem'
    }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>🧠 BRAINWAVE TEST</h1>
      <p style={{ fontSize: '1.5rem', color: '#00D9FF' }}>If you see this, React is working!</p>
      <p style={{ marginTop: '2rem' }}>Background should be dark blue (#0A0E27)</p>
      <p>Text should be white</p>
    </div>
  );
};
