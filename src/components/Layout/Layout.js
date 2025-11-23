import React, { useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import "./Layout.css";

const Layout = ({ children, role, logout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="layout-container">
      <Navbar 
        role={role} 
        logout={logout} 
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        sidebarOpen={sidebarOpen}
      />
      
      <div className="layout-main">
        <Sidebar 
          role={role} 
          isMobileOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        <div className={`layout-content ${sidebarOpen ? 'sidebar-open' : ''}`}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default Layout;