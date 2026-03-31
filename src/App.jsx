import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom'
import { InfrastructureProvider } from './InfrastructureContext'
import { AuthProvider, useAuth } from './auth/AuthContext'
import PrivateRoute from './auth/PrivateRoute'

// страницы
import Home from './pages/Home'
import Detail from './pages/Detail'
import Form from './pages/Form'
import NotFound from './pages/NotFound'

// авторизация
import Login from './auth/Login'
import Register from './auth/Register'

import './App.css'

// navigation
const Navigation = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav style={styles.nav}>
      <div style={styles.navContainer}>
        <Link to="/" style={styles.logo}>
          🚂 железнодорожная инфраструктура
        </Link>
        <div style={styles.navRight}>
          {user ? (
            <>
              <span style={styles.userInfo}>👤 {user.email}</span>
              <button onClick={handleLogout} style={styles.logoutButton}>
                выход
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={styles.navLink}>вход</Link>
              <Link to="/register" style={styles.navLink}>регистрация</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

// основной компонент
const AppContent = () => {
  return (
    <>
      <Navigation />
      <Routes>
        {/* открытые маршруты */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* защищенные маршруты */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>
          }
        />
        <Route
          path="/detail/:id"
          element={
            <PrivateRoute>
              <Detail />
            </PrivateRoute>
          }
        />
        <Route
          path="/add"
          element={
            <PrivateRoute>
              <Form />
            </PrivateRoute>
          }
        />

        {/* ошибка 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

// главное приложение с провайдерами
function App() {
  return (
    <Router>
      <AuthProvider>
        <InfrastructureProvider>
          <AppContent />
        </InfrastructureProvider>
      </AuthProvider>
    </Router>
  )
}

const styles = {
  nav: {
    background: 'linear-gradient(135deg, #e0e7ff 0%, #f3e8ff 100%)',
    color: '#4c1d95',
    padding: '15px 0',
    boxShadow: '0 2px 5px rgba(139, 92, 246, 0.1)',
  },
  navContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#4c1d95',
    textDecoration: 'none',
  },
  navRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
  },
  navLink: {
    color: '#5b21b6',
    textDecoration: 'none',
    padding: '8px 15px',
    borderRadius: '4px',
    transition: 'background-color 0.2s',
    fontWeight: '500',
  },
  userInfo: {
    color: '#6d28d9',
    fontSize: '14px',
  },
  logoutButton: {
    backgroundColor: '#f3e8ff',
    color: '#5b21b6',
    border: '2px solid #c4b5fd',
    padding: '8px 15px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: 'bold',
    transition: '0.2s',
  },
}

export default App

