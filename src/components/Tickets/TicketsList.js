import React from "react";

const TicketsList = ({ tickets, setFormTicket, setEditingTicketId, handleDelete }) => {
  return (
    <ul className="tickets-list">
      {tickets.map(t => (
        <li key={t._id} className="tickets-item">
          {t.nombre} - {t.precio} Bs
          <div style={{ display: "flex", gap: "5px" }}>
            <button
              className="tickets-btn tickets-btn-edit"
              onClick={() => {
                setFormTicket({ nombre: t.nombre, precio: t.precio });
                setEditingTicketId(t._id);
              }}
            >
              Editar
            </button>
            <button
              className="tickets-btn tickets-btn-delete"
              onClick={() => handleDelete(t._id)}
            >
              Eliminar
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default TicketsList;
