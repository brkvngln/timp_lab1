import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from './AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr('');

    try {
      await login(email, password);
      navigate('/');
    } catch (e) {
      setErr(e.message);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>вход</h1>

        {err && <div style={styles.error}>{err}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
              placeholder="admin@railway.com"
              required
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>пароль:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
              placeholder="admin123"
              required
            />
          </div>

          <button type="submit" style={styles.button}>
            входить
          </button>
        </form>

        <p style={styles.footer}>
          нет аккаунта? <Link to="/register" style={styles.link}>зарегистрируйтесь</Link>
        </p>

        <div style={styles.hint}>
          <p style={styles.hintTitle}>тестовые данные:</p>
          <p>email: <strong>admin@railway.com</strong></p>
          <p>пароль: <strong>admin123</strong></p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    padding: '20px',
  },
  card: {
    width: '100%',
    maxWidth: '400px',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: '40px',
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(139, 92, 246, 0.1)',
    border: '2px solid #c7d2fe',
  },
  title: {
    color: '#4c1d95',
    textAlign: 'center',
    marginBottom: '30px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
  },
  label: {
    fontWeight: 'bold',
    color: '#4c1d95',
  },
  input: {
    padding: '12px',
    border: '2px solid #c7d2fe',
    borderRadius: '6px',
    fontSize: '14px',
    fontFamily: 'inherit',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
  button: {
    padding: '12px',
    backgroundColor: '#a78bfa',
    color: '#3f0f63',
    border: '2px solid #c4b5fd',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '16px',
    marginTop: '10px',
  },
  error: {
    backgroundColor: '#fee2e2',
    color: '#7f1d1d',
    padding: '12px',
    borderRadius: '6px',
    marginBottom: '20px',
    border: '2px solid #fecaca',
  },
  footer: {
    textAlign: 'center',
    marginTop: '20px',
    fontSize: '14px',
    color: '#4c1d95',
  },
  link: {
    color: '#7c3aed',
    fontWeight: 'bold',
    textDecoration: 'none',
  },
  hint: {
    backgroundColor: '#f9f5ff',
    padding: '15px',
    borderRadius: '6px',
    marginTop: '20px',
    border: '1px solid #e9d5ff',
    fontSize: '12px',
  },
  hintTitle: {
    fontWeight: 'bold',
    marginBottom: '10px',
    color: '#4c1d95',
  },
};

export default Login;
