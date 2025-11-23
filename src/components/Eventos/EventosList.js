import React, { useState } from "react";
import EventoDetalle from "./EventoDetalle";
import "./EventosList.css";

const EventosList = ({ eventos = [], role, userId, token, onEdit, onDelete, onCompraExitosa }) => {
  const [eventoActivo, setEventoActivo] = useState(null);

  const handleVerDetalle = (evento) => {
    setEventoActivo(evento);
    // Prevenir scroll del body cuando el modal está abierto
    document.body.style.overflow = 'hidden';
  };

  const handleCloseModal = () => {
    setEventoActivo(null);
    // Restaurar scroll del body
    document.body.style.overflow = 'auto';
  };

  return (
    <div className="eventos-list">
      {eventos.length === 0 && <p className="no-eventos">No hay eventos disponibles.</p>}

      {eventos.map((ev) => (
        <div key={ev._id} className="evento-card">
          <div className="evento-header">
            <strong>{ev.fecha.split("T")[0]} - {ev.nombre}</strong>
          </div>

          <div className="evento-body">
            <p><strong>Artista:</strong> {ev.artista}</p>
            <p><strong>Ubicación:</strong> {ev.ubicacion}</p>
            <p><strong>Género:</strong> {ev.genero}</p>
            <p>
              <strong>Tipos de boletos:</strong>{" "}
              {ev.tiposBoletos.map(t => `${t.nombre} (${t.precio}bs)`).join(", ")}
            </p>
            {ev.vendedor && <p><strong>Vendedor:</strong> {ev.vendedor.nombre}</p>}
          </div>

          <div className="evento-actions">
            {(role === "admin" || (role === "vendedor" && ev.vendedor?._id === userId)) && (
              <>
                <button className="btn-editar" onClick={() => onEdit(ev)}>Editar</button>
                {role === "admin" && (
                  <button className="btn-eliminar" onClick={() => onDelete(ev._id)}>Eliminar</button>
                )}
              </>
            )}

            {role === "cliente" && (
              <button className="btn-ver-detalle" onClick={() => handleVerDetalle(ev)}>
                Ver / Comprar
              </button>
            )}
          </div>
        </div>
      ))}

      {eventoActivo && (
        <EventoDetalle
          evento={eventoActivo}
          onClose={handleCloseModal}
          token={token}
          onCompraExitosa={onCompraExitosa}
        />
      )}
    </div>
  );
};

export default EventosList;