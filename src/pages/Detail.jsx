import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useInfrastructure } from '../InfrastructureContext';
import { BeatLoader } from 'react-spinners';

const Detail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { get_object, edit_object, delete_object, error } =
    useInfrastructure();
  const [obj, setObj] = useState(null);
  const [loading, setZagruz] = useState(true);
  const [isEditing, setRedakt] = useState(false);
  const [err, setErr] = useState('');
  const [form, setForma] = useState({
    name: '',
    type: '',
    location: '',
    status: '',
    lastCheck: '',
  });

  useEffect(() => {
    const load = async () => {
      setZagruz(true);
      try {
        const data = await get_object(id);
        setObj(data);
        setForma(data);
      } catch (e) {
        console.error('ошибка:', e);
      } finally {
        setZagruz(false);
      }
    };
    load();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForma({
      ...form,
      [name]: value,
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setErr('');

    if (!form.name || !form.type || !form.location || !form.status) {
      setErr('заполните все поля');
      return;
    }

    try {
      await edit_object(id, form);
      setObj(form);
      setRedakt(false);
      alert('объект обновлён');
    } catch (e) {
      setErr(`ошибка: ${e.message}`);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('удалить этот объект?')) {
      try {
        await delete_object(id);
        navigate('/');
      } catch (e) {
        setErr(`ошибка: ${e.message}`);
      }
    }
  };

  if (loading) {
    return (
      <div style={styles.loaderContainer}>
        <BeatLoader color="#a78bfa" size={15} />
        <p>загружаем...</p>
      </div>
    );
  }

  if (!obj) {
    return <div style={styles.error}>объект не найден</div>;
  }

  if (error) {
    return <div style={styles.error}>{error}</div>;
  }

  return (
    <div style={styles.container}>
      <Link to="/" style={styles.backLink}>
        ← назад
      </Link>

      <div style={styles.card}>
        <div style={styles.header}>
          <h1>{obj.name}</h1>
          <div style={styles.actions}>
            {!isEditing && (
              <>
                <button
                  onClick={() => setRedakt(true)}
                  style={styles.editButton}
                >
                  ✏️ изменить
                </button>
                <button onClick={handleDelete} style={styles.deleteButton}>
                  🗑️ удалить
                </button>
              </>
            )}
          </div>
        </div>

        {err && <div style={styles.error}>{err}</div>}

        {isEditing ? (
          <form onSubmit={handleUpdate} style={styles.form}>
            <div style={styles.formGroup}>
              <label style={styles.label}>название:</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                style={styles.input}
                required
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>тип:</label>
              <input
                type="text"
                name="type"
                value={form.type}
                onChange={handleChange}
                style={styles.input}
                required
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>место:</label>
              <input
                type="text"
                name="location"
                value={form.location}
                onChange={handleChange}
                style={styles.input}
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
              />
            </div>
            <div style={styles.buttonGroup}>
              <button type="submit" style={styles.saveButton}>
                сохранить
              </button>
              <button
                type="button"
                onClick={() => {
                  setRedakt(false);
                  setForma(obj);
                }}
                style={styles.cancelButton}
              >
                отмена
              </button>
            </div>
          </form>
        ) : (
          <div style={styles.details}>
            <div style={styles.detailRow}>
              <span style={styles.label}>id:</span>
              <span>{obj.id}</span>
            </div>
            <div style={styles.detailRow}>
              <span style={styles.label}>название:</span>
              <span>{obj.name}</span>
            </div>
            <div style={styles.detailRow}>
              <span style={styles.label}>тип:</span>
              <span>{obj.type}</span>
            </div>
            <div style={styles.detailRow}>
              <span style={styles.label}>место:</span>
              <span>{obj.location}</span>
            </div>
            <div style={styles.detailRow}>
              <span style={styles.label}>статус:</span>
              <span style={getStatusStyle(obj.status)}>
                {obj.status}
              </span>
            </div>
            <div style={styles.detailRow}>
              <span style={styles.label}>проверка:</span>
              <span>{obj.lastCheck}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const getStatusStyle = (status) => {
  switch (status) {
    case 'исправен':
      return {
        backgroundColor: '#dbeafe',
        color: '#0c4a6e',
        padding: '4px 8px',
        borderRadius: '4px',
      };
    case 'ремонт':
      return {
        backgroundColor: '#fef3c7',
        color: '#78350f',
        padding: '4px 8px',
        borderRadius: '4px',
      };
    default:
      return {};
  }
};

const styles = {
  container: {
    padding: '20px',
    maxWidth: '800px',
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
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
    paddingBottom: '20px',
    borderBottom: '2px solid #f3e8ff',
  },
  actions: {
    display: 'flex',
    gap: '10px',
  },
  editButton: {
    padding: '8px 16px',
    backgroundColor: '#a78bfa',
    color: '#3f0f63',
    border: '2px solid #c4b5fd',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  deleteButton: {
    padding: '8px 16px',
    backgroundColor: '#fee2e2',
    color: '#7f1d1d',
    border: '2px solid #fecaca',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
  },
  formGroup: {
    marginBottom: '20px',
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontWeight: 'bold',
    color: '#4c1d95',
  },
  input: {
    width: '100%',
    padding: '10px',
    border: '2px solid #c7d2fe',
    borderRadius: '6px',
    fontSize: '14px',
    boxSizing: 'border-box',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
  details: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  detailRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px',
    backgroundColor: '#f9f5ff',
    borderRadius: '6px',
    border: '1px solid #e9d5ff',
  },
  buttonGroup: {
    display: 'flex',
    gap: '10px',
    marginTop: '20px',
  },
  saveButton: {
    padding: '10px',
    backgroundColor: '#a78bfa',
    color: '#3f0f63',
    border: '2px solid #c4b5fd',
    borderRadius: '6px',
    cursor: 'pointer',
    flex: 1,
    fontWeight: 'bold',
  },
  cancelButton: {
    padding: '10px',
    backgroundColor: '#f3e8ff',
    color: '#5b21b6',
    border: '2px solid #ede9fe',
    borderRadius: '6px',
    cursor: 'pointer',
    flex: 1,
    fontWeight: 'bold',
  },
  error: {
    backgroundColor: '#fee2e2',
    color: '#7f1d1d',
    padding: '12px',
    borderRadius: '6px',
    marginBottom: '20px',
    border: '2px solid #fecaca',
  },
  loaderContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    minHeight: '400px',
    gap: '20px',
  },
};

export default Detail;
