import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "../components/Layout/Layout";
import Dashboard from "../components/Dashboard/Dashboard";
import Tickets from "../components/Tickets/Tickets";
import Eventos from "../components/Eventos/Eventos";
import Ventas from "../components/Ventas/Ventas";

import Perfil from "../components/Perfil/Perfil";
import Configuracion from "../components/Configuracion/Configuracion";
import Ayuda from "../components/Ayuda/Ayuda"

const VendedorDashboard = ({ token, role, logout }) => {
  return (
    <Layout role={role} logout={logout}>
      <Routes>
        <Route path="/" element={<Dashboard role={role} />} />
        <Route path="dashboard" element={<Dashboard role={role} />} />
        <Route path="tickets" element={<Tickets token={token} role={role} />} />
        <Route path="eventos" element={<Eventos token={token} role={role} />} />
        <Route path="ventas" element={<Ventas token={token} />} />
        
        <Route path="perfil" element={<Perfil token={token} />} />
        <Route path="configuracion" element={<Configuracion token={token} />} />
        <Route path="ayuda" element={<Ayuda />} />
      </Routes>
    </Layout>
  );
};

export default VendedorDashboard;