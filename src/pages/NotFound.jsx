import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.title}>404</h1>
        <p style={styles.message}>страница не найдена</p>
        <Link to="/" style={styles.button}>← на главную</Link>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '500px',
    padding: '20px',
  },
  content: {
    textAlign: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: '40px',
    borderRadius: '12px',
    border: '2px solid #c7d2fe',
    boxShadow: '0 4px 6px rgba(139, 92, 246, 0.1)',
  },
  title: {
    fontSize: '72px',
    color: '#7c3aed',
    margin: '0 0 10px 0',
  },
  message: {
    fontSize: '18px',
    color: '#4c1d95',
    marginBottom: '25px',
  },
  button: {
    display: 'inline-block',
    padding: '12px 24px',
    backgroundColor: '#a78bfa',
    color: '#3f0f63',
    border: '2px solid #c4b5fd',
    borderRadius: '6px',
    textDecoration: 'none',
    fontWeight: 'bold',
    fontSize: '16px',
  },
};

export default NotFound;
