import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "../components/Layout/Layout";
import Dashboard from "../components/Dashboard/Dashboard";
import Eventos from "../components/Eventos/Eventos";

import Perfil from "../components/Perfil/Perfil";
import Compras from "../components/Compras/Compras";
import Configuracion from "../components/Configuracion/Configuracion";
import Ayuda from "../components/Ayuda/Ayuda";

const ClienteDashboard = ({ token, role, logout }) => {
  return (
    <Layout role={role} logout={logout}>
      <Routes>
        <Route path="/" element={<Dashboard role={role} />} />
        <Route path="dashboard" element={<Dashboard role={role} />} />
        <Route path="eventos" element={<Eventos token={token} role={role} />} />

        <Route path="compras" element={<Compras token={token} role={role} />} />
        <Route path="perfil" element={<Perfil token={token} />} />
        <Route path="configuracion" element={<Configuracion token={token} />} />
        <Route path="ayuda" element={<Ayuda />} />
      </Routes>
    </Layout>
  );
};

export default ClienteDashboard;
