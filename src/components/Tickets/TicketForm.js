import React from "react";

const TicketForm = ({ formTicket, setFormTicket, handleSubmit, editingTicketId, loading }) => {
  return (
    <form onSubmit={handleSubmit} className="tickets-form">
      <input
        placeholder="Nombre"
        value={formTicket.nombre}
        onChange={e => setFormTicket({ ...formTicket, nombre: e.target.value })}
        required
      />
      <input
        type="number"
        placeholder="Precio"
        value={formTicket.precio}
        onChange={e => setFormTicket({ ...formTicket, precio: e.target.value })}
        required
      />
      <button type="submit" disabled={loading}>
        {editingTicketId ? "Actualizar" : "Crear"}
      </button>
    </form>
  );
};

export default TicketForm;
