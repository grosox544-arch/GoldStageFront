import React from "react";

const Navbar = ({ role, logout, onToggleSidebar, sidebarOpen }) => {
  const getUserInitials = () => {
    // En una aplicación real, esto vendría del contexto de usuario
    return "US";
  };

  const getUserName = () => {
    // En una aplicación real, esto vendría del contexto de usuario
    return "Usuario Sistema";
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <button 
          className="menu-toggle"
          onClick={onToggleSidebar}
          style={{
            background: 'none',
            border: 'none',
            color: 'white',
            fontSize: '1.5rem',
            cursor: 'pointer',
            padding: '5px'
          }}
        >
          {sidebarOpen ? '✕' : '☰'}
        </button>
        <div className="navbar-brand">
          <div className="brand-logo">
            <svg viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
          </div>
          <span>AdminPanel</span>
        </div>
      </div>

      <div className="navbar-user">
        <div className="user-info">
          <div className="user-avatar">
            {getUserInitials()}
          </div>
          <div className="user-details">
            <span className="user-name">{getUserName()}</span>
            <span className="user-role">{role}</span>
          </div>
        </div>
        <button className="logout-btn" onClick={logout}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/>
          </svg>
          Salir
        </button>
      </div>
    </nav>
  );
};

export default Navbar;