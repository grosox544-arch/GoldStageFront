import React, { useState, useEffect } from "react";
import "./Reportes.css";

const Reportes = ({ token, role }) => {
  const [reportes, setReportes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // useEffect siempre se llama, incluso si role no es admin
  useEffect(() => {
    const fetchReportes = async () => {
      if (role !== "admin") return; // bloquea fetch si no es admin
      setLoading(true);
      try {
        const data = [
          { id: 1, nombre: "Ventas por evento", descripcion: "Reporte de ventas totales por evento" },
          { id: 2, nombre: "Usuarios activos", descripcion: "Cantidad de usuarios registrados y activos" },
          { id: 3, nombre: "Tickets vendidos", descripcion: "Cantidad de entradas vendidas por tipo" }
        ];
        setReportes(data);
      } catch (err) {
        setError("Error al cargar reportes");
      } finally {
        setLoading(false);
      }
    };
    fetchReportes();
  }, [role]);

  // ahora sí renderizamos condicionalmente
  if (role !== "admin") return <p style={{ color: "red" }}>No tienes permisos para ver esta sección</p>;

  return (
    <section className="reportes-section">
      <h2>Reportes y Ayuda</h2>
      {error && <p className="error">{error}</p>}
      {loading && <p>Cargando reportes...</p>}

      <ul className="reportes-list">
        {reportes.map(r => (
          <li key={r.id} className="reporte-item">
            <div className="reporte-info">
              <strong>{r.nombre}</strong>
              <p>{r.descripcion}</p>
            </div>
            <button className="btn-ver-detalle">Ver</button>
          </li>
        ))}
      </ul>

  <div className="admin-ayuda">
  <h3>Ayuda / Configuración</h3>
  <p>En esta sección podrás acceder a tutoriales, documentación y opciones de configuración del sistema.</p>
  <button
    className="btn-config"
    onClick={() => {
      const element = document.getElementById("configuracion-ayuda");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }}
  >
    Ir a Configuración
  </button>
</div>

    </section>
  );
};

export default Reportes;
