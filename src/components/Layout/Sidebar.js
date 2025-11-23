import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = ({ role, isMobileOpen, onClose }) => {
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Detectar tamaño de pantalla para colapsar automáticamente
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsCollapsed(true);
      } else {
        setIsCollapsed(false);
      }
    };

    handleResize(); // Ejecutar al montar
    window.addEventListener('resize', handleResize);
    
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isActive = (path) => {
    return location.pathname === path || location.pathname.includes(path);
  };

  const handleItemClick = () => {
    // En móvil, cerrar sidebar al hacer click en un item
    if (window.innerWidth < 768 && onClose) {
      onClose();
    }
  };

  const getMenuItems = () => {
    const baseItems = [
      {
        path: "/Dashboard",
        icon: "📊",
        text: "Dashboard",
        badge: null,
        roles: ["admin", "vendedor", "cliente"]
      },
      {
        path: "/perfil", 
        icon: "👤",
        text: "Mi Perfil",
        badge: null,
        roles: ["admin", "vendedor", "cliente"]
      }
    ];

    const roleSpecificItems = {
      admin: [
        {
          path: "/usuarios",
          icon: "👥",
          text: "Usuarios",
          badge: "3",
          roles: ["admin"]
        },
        {
          path: "/tickets",
          icon: "🎫", 
          text: "Tickets",
          badge: "8",
          roles: ["admin"]
        },
        {
          path: "/eventos",
          icon: "🎭",
          text: "Eventos",
          badge: null,
          roles: ["admin"]
        },
        {
          path: "/reportes",
          icon: "📈",
          text: "Reportes",
          badge: "nuevo",
          roles: ["admin"]
        }
      ],
      vendedor: [
        {
          path: "/tickets",
          icon: "🎫",
          text: "Tickets",
          badge: "12",
          roles: ["vendedor"]
        },
        {
          path: "/eventos",
          icon: "🎭",
          text: "Eventos", 
          badge: null,
          roles: ["vendedor"]
        },
        {
          path: "/ventas",
          icon: "💰",
          text: "Mis Ventas",
          badge: null,
          roles: ["vendedor"]
        },
       
      ],
      cliente: [
        {
          path: "/eventos",
          icon: "🎭",
          text: "Eventos",
          badge: "3",
          roles: ["cliente"]
        },
       
      ]
    };

    return [
      ...baseItems,
      ...(roleSpecificItems[role] || [])
    ];
  };

  const menuItems = getMenuItems();

  return (
    <>
      {/* Overlay para móvil */}
      {isMobileOpen && (
        <div 
          className="sidebar-overlay"
          onClick={onClose}
        />
      )}
      
      <aside className={`
        sidebar 
        ${isCollapsed ? 'collapsed' : ''}
        ${isMobileOpen ? 'mobile-open' : ''}
      `}>
        {/* Header del Sidebar */}
        <div className="sidebar-header">
          <div className="sidebar-title">
            {!isCollapsed && "Menú Principal"}
          </div>
          <div className="sidebar-subtitle">
            {!isCollapsed && `Rol: ${role}`}
          </div>
          
          {/* Botón para colapsar/expandir (solo desktop) */}
          <button 
            className="sidebar-toggle"
            onClick={() => setIsCollapsed(!isCollapsed)}
            title={isCollapsed ? "Expandir menú" : "Colapsar menú"}
          >
            {isCollapsed ? "→" : "←"}
          </button>
        </div>
        
        {/* Menú de Navegación */}
        <nav className="sidebar-menu">
          <div className="menu-section">
            {!isCollapsed && (
              <div className="menu-label">Navegación</div>
            )}
            <ul className="menu-items">
              {menuItems.map((item, index) => (
                <li key={index}>
                  <Link 
                    to={item.path}
                    className={`menu-item ${isActive(item.path) ? "active" : ""}`}
                    onClick={handleItemClick}
                    title={isCollapsed ? item.text : ""}
                  >
                    <span className="menu-icon">{item.icon}</span>
                    {!isCollapsed && (
                      <>
                        <span className="menu-text">{item.text}</span>
                        {item.badge && (
                          <span className={`menu-badge ${item.badge === 'nuevo' ? 'new' : ''}`}>
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Menú de Configuración */}
          {!isCollapsed && (
            <div className="menu-section">
              <div className="menu-label">Configuración</div>
              <ul className="menu-items">
                <li>
                  <Link 
                    to="/configuracion"
                    className={`menu-item ${isActive("/configuracion") ? "active" : ""}`}
                    onClick={handleItemClick}
                  >
                    <span className="menu-icon">⚙️</span>
                    <span className="menu-text">Configuración</span>
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/ayuda"
                    className={`menu-item ${isActive("/ayuda") ? "active" : ""}`}
                    onClick={handleItemClick}
                  >
                    <span className="menu-icon">❓</span>
                    <span className="menu-text">Ayuda</span>
                  </Link>
                </li>
              </ul>
            </div>
          )}
        </nav>

        {/* Footer del Sidebar */}
        {!isCollapsed && (
          <div className="sidebar-footer">
            <div className="sidebar-version">v2.1.0</div>
            <div className="sidebar-status">
              <div className="status-indicator online"></div>
              <span>Sistema en línea</span>
            </div>
          </div>
        )}
      </aside>
    </>
  );
};

export default Sidebar;