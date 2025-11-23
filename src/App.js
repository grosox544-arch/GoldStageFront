import React, { useState, useEffect } from "react";
import Login from "./components/Login/Login";
import AdminDashboard from "./pages/AdminDashboard";
import VendedorDashboard from "./pages/VendedorDashboard";
import ClienteDashboard from "./pages/ClienteDashboard";
import "./App.css";

// Componente de carga
const LoadingScreen = () => (
  <div className="loading-screen">
    <div className="loading-content">
      <div className="loading-spinner"></div>
      <div className="loading-text">Cargando aplicación</div>
      <div className="loading-subtext">Preparando tu experiencia...</div>
    </div>
  </div>
);

// Componente de error
const ErrorScreen = ({ message, onRetry }) => (
  <div className="error-screen">
    <div className="error-content">
      <div className="error-icon">⚠️</div>
      <h1 className="error-title">Algo salió mal</h1>
      <p className="error-message">{message}</p>
      <button className="retry-button" onClick={onRetry}>
        Reintentar
      </button>
    </div>
  </div>
);

// Modal de sesión expirada
const SessionExpiryModal = ({ secondsRemaining, onExtend, onLogout }) => (
  <div className="session-modal-overlay">
    <div className="session-modal">
      <div className="session-icon">⏰</div>
      <h2 className="session-title">Sesión por expirar</h2>
      <p className="session-message">
        Tu sesión está a punto de expirar por inactividad. 
        ¿Deseas extenderla?
      </p>
      <div className="session-timer">{secondsRemaining}s</div>
      <div className="session-buttons">
        <button 
          className="session-button primary" 
          onClick={onExtend}
        >
          Continuar sesión
        </button>
        <button 
          className="session-button secondary" 
          onClick={onLogout}
        >
          Cerrar sesión
        </button>
      </div>
    </div>
  </div>
);

function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [role, setRole] = useState(localStorage.getItem("role") || "");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showSessionModal, setShowSessionModal] = useState(false);
  const [sessionTimer, setSessionTimer] = useState(60);

  // Simular carga inicial
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // Manejo de sesión y almacenamiento
  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }

    if (role) {
      localStorage.setItem("role", role);
    } else {
      localStorage.removeItem("role");
    }
  }, [token, role]);

  // Control de inactividad
  useEffect(() => {
    if (!token) return;

    let inactivityTimer;
    let sessionCountdown;

    const resetTimer = () => {
      clearTimeout(inactivityTimer);
      clearInterval(sessionCountdown);
      setShowSessionModal(false);

      // 5 minutos de inactividad
      inactivityTimer = setTimeout(() => {
        setShowSessionModal(true);
        setSessionTimer(60);
        
        sessionCountdown = setInterval(() => {
          setSessionTimer(prev => {
            if (prev <= 1) {
              clearInterval(sessionCountdown);
              handleLogout();
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
      }, 5 * 60 * 1000); // 5 minutos
    };

    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'];
    events.forEach(event => {
      document.addEventListener(event, resetTimer);
    });

    resetTimer();

    return () => {
      clearTimeout(inactivityTimer);
      clearInterval(sessionCountdown);
      events.forEach(event => {
        document.removeEventListener(event, resetTimer);
      });
    };
  }, [token]);

  const handleLogout = () => {
    setToken("");
    setRole("");
    setShowSessionModal(false);
    localStorage.removeItem("token");
    localStorage.removeItem("role");
  };

  const handleExtendSession = () => {
    setShowSessionModal(false);
  };

  const handleRetry = () => {
    setError(null);
    setLoading(true);
    setTimeout(() => setLoading(false), 1000);
  };

  // Manejo de errores globales
  useEffect(() => {
    const handleGlobalError = (error) => {
      console.error('Error global:', error);
      setError('Ha ocurrido un error inesperado. Por favor, recarga la página.');
    };

    window.addEventListener('error', handleGlobalError);
    window.addEventListener('unhandledrejection', handleGlobalError);

    return () => {
      window.removeEventListener('error', handleGlobalError);
      window.removeEventListener('unhandledrejection', handleGlobalError);
    };
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  if (error) {
    return <ErrorScreen message={error} onRetry={handleRetry} />;
  }

  if (!token) {
    return <Login setToken={setToken} setRole={setRole} />;
  }

  // Modal de sesión expirada
  if (showSessionModal) {
    return (
      <>
        {renderDashboard()}
        <SessionExpiryModal
          secondsRemaining={sessionTimer}
          onExtend={handleExtendSession}
          onLogout={handleLogout}
        />
      </>
    );
  }

  return renderDashboard();

  function renderDashboard() {
    switch (role) {
      case "admin":
        return (
          <div className="dashboard-enter">
            <AdminDashboard token={token} role={role} logout={handleLogout} />
          </div>
        );
      case "vendedor":
        return (
          <div className="dashboard-enter">
            <VendedorDashboard token={token} role={role} logout={handleLogout} />
          </div>
        );
      case "cliente":
        return (
          <div className="dashboard-enter">
            <ClienteDashboard token={token} role={role} logout={handleLogout} />
          </div>
        );
      default:
        return (
          <ErrorScreen 
            message="Rol de usuario no válido. Por favor, contacta al administrador." 
            onRetry={handleLogout}
          />
        );
    }
  }
}

export default App;