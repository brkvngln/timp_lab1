import React from 'react';
import { Link } from 'react-router-dom';
import { useInfrastructure } from '../InfrastructureContext';
import { BeatLoader } from 'react-spinners';

const Home = () => {
  const { objects, loading, error } = useInfrastructure();

  if (loading) {
    return (
      <div style={styles.loaderContainer}>
        <BeatLoader color="#a78bfa" size={15} />
        <p>загружаем объекты...</p>
      </div>
    );
  }

  if (error) {
    return <div style={styles.error}>{error}</div>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1>объекты инфраструктуры</h1>
        <Link to="/add" style={styles.addButton}>
          ➕ добавить
        </Link>
      </div>

      {objects.length === 0 ? (
        <p style={styles.noData}>нет объектов. <Link to="/add">добавьте первый</Link></p>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>id</th>
              <th style={styles.th}>название</th>
              <th style={styles.th}>тип</th>
              <th style={styles.th}>место</th>
              <th style={styles.th}>статус</th>
              <th style={styles.th}>проверка</th>
              <th style={styles.th}>действия</th>
            </tr>
          </thead>
          <tbody>
            {objects.map((obj) => (
              <tr key={obj.id} style={styles.tr}>
                <td style={styles.td}>{obj.id}</td>
                <td style={styles.td}>{obj.name}</td>
                <td style={styles.td}>{obj.type}</td>
                <td style={styles.td}>{obj.location}</td>
                <td style={{ ...styles.td, ...getStatusStyle(obj.status) }}>
                  {obj.status}
                </td>
                <td style={styles.td}>{obj.lastCheck}</td>
                <td style={styles.td}>
                  <Link to={`/detail/${obj.id}`} style={styles.actionLink}>
                    📋 подробно
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

const getStatusStyle = (status) => {
  switch (status) {
    case 'исправен':
      return { backgroundColor: '#dbeafe', color: '#0c4a6e' };
    case 'ремонт':
      return { backgroundColor: '#fef3c7', color: '#78350f' };
    default:
      return {};
  }
};

const styles = {
  container: {
    padding: '20px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
  },
  addButton: {
    padding: '10px 20px',
    backgroundColor: '#a78bfa',
    color: '#3f0f63',
    textDecoration: 'none',
    borderRadius: '4px',
    fontSize: '14px',
    fontWeight: 'bold',
    border: '2px solid #c4b5fd',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    boxShadow: '0 1px 3px rgba(139, 92, 246, 0.1)',
  },
  th: {
    backgroundColor: '#e0e7ff',
    padding: '12px',
    textAlign: 'left',
    fontWeight: 'bold',
    borderBottom: '2px solid #c7d2fe',
    color: '#4c1d95',
  },
  tr: {
    borderBottom: '1px solid #f3e8ff',
  },
  td: {
    padding: '12px',
  },
  error: {
    backgroundColor: '#fee2e2',
    color: '#7f1d1d',
    padding: '15px',
    borderRadius: '4px',
    margin: '20px',
    border: '2px solid #fecaca',
  },
  noData: {
    textAlign: 'center',
    color: '#666',
    padding: '40px',
  },
  loaderContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    minHeight: '400px',
    gap: '20px',
  },
  actionLink: {
    color: '#7c3aed',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: 'bold',
  },
};

export default Home;

