import React, { useState, useEffect } from "react";
import axios from "axios";
import TicketForm from "./TicketForm";
import TicketsList from "./TicketsList";
import "./Tickets.css";

const Tickets = ({ token }) => {
  const [tickets, setTickets] = useState([]);
  const [formTicket, setFormTicket] = useState({ nombre: "", precio: "" });
  const [editingTicketId, setEditingTicketId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchTickets = async () => {
    if (!token) return setError("Debes iniciar sesión");
    try {
      const res = await axios.get("http://localhost:4000/tipos", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTickets(res.data);
    } catch (err) {
      setError(err.response?.data?.msg || "Error al cargar tickets");
    }
  };

  useEffect(() => { fetchTickets(); }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formTicket.nombre || !formTicket.precio) return setError("Completa todos los campos");
    if (!token) return setError("Debes iniciar sesión");

    setLoading(true);
    try {
      let res;
      if (editingTicketId) {
        res = await axios.put(`http://localhost:4000/tipos/${editingTicketId}`, formTicket, { headers: { Authorization: `Bearer ${token}` } });
        setTickets(tickets.map(t => t._id === editingTicketId ? res.data : t));
        setEditingTicketId(null);
      } else {
        res = await axios.post("http://localhost:4000/tipos", formTicket, { headers: { Authorization: `Bearer ${token}` } });
        setTickets([...tickets, res.data]);
      }
      setFormTicket({ nombre: "", precio: "" });
      setError("");
    } catch (err) {
      setError(err.response?.data?.msg || "Error al guardar ticket");
    } finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (!token) return setError("Debes iniciar sesión");
    try {
      await axios.delete(`http://localhost:4000/tipos/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      setTickets(tickets.filter(t => t._id !== id));
    } catch (err) {
      setError(err.response?.data?.msg || "Error al eliminar ticket");
    }
  };

  return (
    <section className="tickets-section">
      <h2>Tipos de Entrada ({tickets.length})</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <TicketForm
        formTicket={formTicket}
        setFormTicket={setFormTicket}
        handleSubmit={handleSubmit}
        editingTicketId={editingTicketId}
        loading={loading}
      />
      <TicketsList
        tickets={tickets}
        setFormTicket={setFormTicket}
        setEditingTicketId={setEditingTicketId}
        handleDelete={handleDelete}
      />
    </section>
  );
};

export default Tickets;
