import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useInfrastructure } from '../InfrastructureContext';

const Form = () => {
  const navigate = useNavigate();
  const { add_object } = useInfrastructure();
  const [error, setOshibka] = useState('');
  const [form, setForma] = useState({
    name: '',
    type: '',
    location: '',
    status: '',
    lastCheck: new Date().toISOString().split('T')[0],
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForma({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setOshibka('');

    if (!form.name || !form.type || !form.location || !form.status) {
      setOshibka('заполните все поля');
      return;
    }

    try {
      await add_object(form);
      alert('объект добавлен!');
      navigate('/');
    } catch (err) {
      setOshibka(`ошибка: ${err.message}`);
    }
  };

  return (
    <div style={styles.container}>
      <Link to="/" style={styles.backLink}>
        ← назад
      </Link>

      <div style={styles.card}>
        <h1 style={styles.title}>добавить объект</h1>

        {error && <div style={styles.error}>{error}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>название:</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              style={styles.input}
              placeholder="стрелка №10"
              required
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>тип:</label>
            <select
              name="type"
              value={form.type}
              onChange={handleChange}
              style={styles.input}
              required
            >
              <option value="">выбрать</option>
              <option value="стрелка">стрелка</option>
              <option value="светофор">светофор</option>
              <option value="рельс">рельс</option>
              <option value="сигнализация">сигнализация</option>
              <option value="платформа">платформа</option>
            </select>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>место:</label>
            <input
              type="text"
              name="location"
              value={form.location}
              onChange={handleChange}
              style={styles.input}
              placeholder="140 км пути"
              required
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>статус:</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              style={styles.input}
              required
            >
              <option value="">выбрать</option>
              <option value="исправен">исправен</option>
              <option value="ремонт">ремонт</option>
            </select>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>проверка:</label>
            <input
              type="date"
              name="lastCheck"
              value={form.lastCheck}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.buttonGroup}>
            <button type="submit" style={styles.submitButton}>
              ➕ добавить
            </button>
            <Link to="/" style={styles.cancelLink}>
              отмена
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '20px',
    maxWidth: '600px',
    margin: '0 auto',
  },
  backLink: {
    color: '#7c3aed',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: 'bold',
    marginBottom: '20px',
    display: 'inline-block',
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: '30px',
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(139, 92, 246, 0.1)',
    border: '2px solid #c7d2fe',
  },
  title: {
    color: '#4c1d95',
    marginBottom: '25px',
    textAlign: 'center',
  },
  error: {
    backgroundColor: '#fee2e2',
    color: '#7f1d1d',
    padding: '12px',
    borderRadius: '6px',
    marginBottom: '20px',
    border: '2px solid #fecaca',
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
    padding: '10px',
    border: '2px solid #c7d2fe',
    borderRadius: '6px',
    fontSize: '14px',
    fontFamily: 'inherit',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
  buttonGroup: {
    display: 'flex',
    gap: '10px',
    marginTop: '20px',
  },
  submitButton: {
    flex: 1,
    padding: '12px',
    backgroundColor: '#a78bfa',
    color: '#3f0f63',
    border: '2px solid #c4b5fd',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '14px',
  },
  cancelLink: {
    flex: 1,
    padding: '12px',
    backgroundColor: '#f3e8ff',
    color: '#5b21b6',
    border: '2px solid #ede9fe',
    borderRadius: '6px',
    textDecoration: 'none',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: '14px',
  },
};

export default Form;
