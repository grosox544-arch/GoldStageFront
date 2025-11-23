import React from "react";
import { Routes, Route } from "react-router-dom";

import Layout from "../components/Layout/Layout";
import Dashboard from "../components/Dashboard/Dashboard";
import Usuarios from "../components/Usuarios/Usuarios";
import Tickets from "../components/Tickets/Tickets";
import Eventos from "../components/Eventos/Eventos";
import Reportes from "../components/Reportes/Reportes";
import Perfil from "../components/Perfil/Perfil";
import Configuracion from "../components/Configuracion/Configuracion";
import Ayuda from "../components/Ayuda/Ayuda"

const AdminDashboard = ({ token, role, logout }) => {
  return (
    <Layout role={role} logout={logout}>
      <Routes>

        {/* --- RUTA PRINCIPAL --- */}
        <Route path="/" element={<Dashboard token={token} role={role} />} />
        <Route path="dashboard" element={<Dashboard token={token} role={role} />} />

        {/* --- RUTAS SOLO PARA ADMIN --- */}
        {role === "admin" && (
          <>
            <Route path="usuarios" element={<Usuarios token={token} role={role} />} />
            <Route path="tickets" element={<Tickets token={token} />} />
            <Route path="eventos" element={<Eventos token={token} role={role} />} />
            <Route path="reportes" element={<Reportes token={token} role={role} />} />
          </>
        )}

        {/* --- RUTAS PARA VENDEDOR --- */}
        {role === "vendedor" && (
          <>
            <Route path="tickets" element={<Tickets token={token} />} />
            <Route path="eventos" element={<Eventos token={token} role={role} />} />
          </>
        )}

        {/* --- RUTAS PARA CLIENTE --- */}
        {role === "cliente" && (
          <>
            <Route path="eventos" element={<Eventos token={token} role={role} />} />
            <Route path="mis-tickets" element={<Tickets token={token} role={role} />} />
          </>
        )}

        {/* --- RUTAS COMUNES PARA TODOS --- */}
        <Route path="perfil" element={<Perfil token={token} />} />
        <Route path="configuracion" element={<Configuracion token={token} />} />
        <Route path="ayuda" element={<Ayuda />} />

      </Routes>
    </Layout>
  );
};

export default AdminDashboard;
