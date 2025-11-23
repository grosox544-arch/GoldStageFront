import React from "react";
import { useLocation } from "react-router-dom";
import "./Dashboard.css";

const Dashboard = () => {
  const location = useLocation();

  // Datos específicos por rol
  const getRoleData = () => {
    const path = location.pathname;

    if (path.includes('admin')) {
      return {
        title: "Panel de Administración",
        subtitle: "Gestión completa del sistema",
        stats: [
          { title: "Total Usuarios", value: 14, change: 2, icon: "👥", color: "#6C5CE7", bg: "#EDE7F6" },
          { title: "Tickets Activos", value: 8, change: 3, icon: "🎫", color: "#00B894", bg: "#E0F2F1" },
          { title: "Eventos Activos", value: 5, change: 1, icon: "🎭", color: "#FD79A8", bg: "#FDE2EC" },
          { title: "Ingresos Totales", value: "$2.4k", change: 12, icon: "💰", color: "#FF9F43", bg: "#FFF4E6" }
        ]
      };
    } else if (path.includes('vendedor')) {
      return {
        title: "Panel de Vendedor",
        subtitle: "Gestión de ventas y clientes",
        stats: [
          { title: "Ventas Hoy", value: 24, change: 5, icon: "🛒", color: "#0984E3", bg: "#E8F0FE" },
          { title: "Tickets Vendidos", value: 156, change: 12, icon: "🎫", color: "#00B894", bg: "#E0F2F1" },
          { title: "Clientes Nuevos", value: 8, change: 2, icon: "👥", color: "#6C5CE7", bg: "#EDE7F6" },
          { title: "Comisiones", value: "$450", change: 8, icon: "💰", color: "#FF9F43", bg: "#FFF4E6" }
        ]
      };
    } else {
      // Cliente: presentación detallada de la página
      return {
        title: "Mi Panel",
        subtitle: "Bienvenido a GoldStage",
        resumen: `
          GoldStage es tu espacio para descubrir, gestionar y disfrutar de tus eventos favoritos. 
          Aquí podrás:
          
          🎭 Explorar todos los eventos disponibles y acceder a detalles completos.
          🎫 Ver y administrar los tickets que has comprado.
          ⭐ Guardar tus eventos favoritos para no perderte ninguna experiencia.
          📅 Mantenerte al día con tus próximos eventos y actividades musicales.
          
          Todo esto desde un panel intuitivo y fácil de usar, pensado para que tu experiencia sea cómoda y divertida.
        `
      };
    }
  };

  const roleData = getRoleData();

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1 className="dashboard-title">{roleData.title}</h1>
        <p className="dashboard-subtitle">{roleData.subtitle}</p>
        {roleData.resumen && <pre className="dashboard-resumen">{roleData.resumen}</pre>}
      </div>

      {/* Estadísticas solo para admin y vendedor */}
      {(location.pathname.includes('admin') || location.pathname.includes('vendedor')) && (
        <div className="stats-grid">
          {roleData.stats.map((stat, index) => (
            <div key={index} className="stat-card" style={{ backgroundColor: stat.bg }}>
              <div className="stat-icon" style={{ color: stat.color }}>
                {stat.icon}
              </div>
              <div className="stat-info">
                <div className="stat-title">{stat.title}</div>
                <div className="stat-value">{stat.value}</div>
                {stat.change !== "" && (
                  <div className={`stat-change ${stat.change > 0 ? "positive" : "negative"}`}>
                    {stat.change > 0 ? `+${stat.change}` : stat.change}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="dashboard-content">
        {location.pathname.includes('admin') && <AdminContent />}
        {location.pathname.includes('vendedor') && <VendedorContent />}
        {location.pathname.includes('cliente') && <ClienteContent />}
      </div>
    </div>
  );
};

// Contenido específico por rol
const AdminContent = () => (
  <div className="role-specific-content">
    <h2>Gestión del Sistema</h2>
    <p>Administra usuarios, tickets y eventos desde este panel.</p>
  </div>
);

const VendedorContent = () => (
  <div className="role-specific-content">
    <h2>Gestión de Ventas</h2>
    <p>Controla tus ventas, clientes y tickets desde este panel.</p>
  </div>
);

const ClienteContent = () => (
  <div className="role-specific-content">
    <h2>Resumen del Panel</h2>
    <p>
      GoldStage te permite explorar eventos, administrar tus tickets comprados, guardar favoritos
      y mantenerte al día con tus próximas experiencias musicales de manera sencilla y divertida.
    </p>
  </div>
);

export default Dashboard;
