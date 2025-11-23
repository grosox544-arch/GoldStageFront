import React from "react";
import "./Configuracion.css";

const Configuracion = ({ token }) => {
  // Aquí podrías agregar más lógica, fetch de configuración desde backend si se requiere
  const handleTutorialClick = () => {
    alert("Redirigiendo a tutoriales...");
    // window.open("https://tu-documentacion.com/tutoriales", "_blank");
  };

  const handleDocsClick = () => {
    alert("Redirigiendo a documentación...");
    // window.open("https://tu-documentacion.com/docs", "_blank");
  };

  const handleSettingsClick = () => {
    alert("Abriendo configuración del sistema...");
    // Aquí podrías abrir un modal o una sección de ajustes
  };

  return (
    <section className="configuracion-section">
      <h2>Configuración y Ayuda</h2>
      <p>En esta sección puedes acceder a tutoriales, documentación y opciones de configuración.</p>

      <div className="config-buttons">
        <button className="btn-config" onClick={handleTutorialClick}>
          Tutoriales
        </button>
        <button className="btn-config" onClick={handleDocsClick}>
          Documentación
        </button>
        <button className="btn-config" onClick={handleSettingsClick}>
          Ajustes del Sistema
        </button>
      </div>
    </section>
  );
};

export default Configuracion;
