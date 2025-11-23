import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import EventoForm from "./EventoForm";
import EventosList from "./EventosList";
import ConfirmModal from "./ConfirmModal";
import EventoDetalle from "./EventoDetalle";
import "./Eventos.css";

const Eventos = ({ token, role }) => {
  const [eventos, setEventos] = useState([]);
  const [editEvent, setEditEvent] = useState(null);
  const [createMode, setCreateMode] = useState(false);
  const [tiposBoletos, setTiposBoletos] = useState([]);
  const [vendedores, setVendedores] = useState([]);
  const [form, setForm] = useState({
    nombre: "",
    artista: "",
    fecha: "",
    ubicacion: "",
    genero: "",
    tiposBoletos: [],
    vendedor: ""
  });
  const [modalVisible, setModalVisible] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  // NUEVO: Estado para el modal de detalle
  const [modalEvento, setModalEvento] = useState(null);

  const config = useMemo(() => ({ headers: { Authorization: `Bearer ${token}` } }), [token]);

  const userId = useMemo(() => {
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload.id || null;
    } catch {
      return null;
    }
  }, [token]);

  useEffect(() => {
    fetchEventos();
    fetchTiposBoletos();
    fetchVendedores();
  }, []);

  // Traer eventos
  const fetchEventos = async () => {
    try {
      const res = await axios.get("http://localhost:4000/eventos", config);
      setEventos(res.data);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || "Error al obtener eventos");
    }
  };

  // Traer tipos de boletos
  const fetchTiposBoletos = async () => {
    try {
      const res = await axios.get("http://localhost:4000/tipos", config);
      setTiposBoletos(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Traer usuarios con rol "vendedor" (solo admin)
  const fetchVendedores = async () => {
    if (role !== "admin") return;
    try {
      const res = await axios.get("http://localhost:4000/users", config);
      const vendedoresData = res.data.filter(u => u.role?.name === "vendedor");
      setVendedores(vendedoresData);
    } catch (err) {
      console.error(err);
    }
  };

  // Crear / Editar evento
  const startCreate = () => {
    setForm({ nombre: "", artista: "", fecha: "", ubicacion: "", genero: "", tiposBoletos: [], vendedor: [] });
    setCreateMode(true);
    setEditEvent(null);
  };

  const startEdit = (evento) => {
    setForm({
      nombre: evento.nombre,
      artista: evento.artista,
      fecha: evento.fecha ? evento.fecha.split("T")[0] : "",
      ubicacion: evento.ubicacion,
      genero: evento.genero,
      tiposBoletos: evento.tiposBoletos.map(t => t.nombre),
      vendedor: evento.vendedor?._id || ""
    });
    setEditEvent(evento);
    setCreateMode(false);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      let updatedTipos = checked ? [...form.tiposBoletos, value] : form.tiposBoletos.filter(t => t !== value);
      setForm({ ...form, tiposBoletos: updatedTipos });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (createMode) await axios.post("http://localhost:4000/eventos", form, config);
      else if (editEvent) await axios.put(`http://localhost:4000/eventos/${editEvent._id}`, form, config);
      setCreateMode(false);
      setEditEvent(null);
      fetchEventos();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || "Error al guardar evento");
    }
  };

  const confirmDelete = (id) => {
    setDeleteId(id);
    setModalVisible(true);
  };

  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:4000/eventos/${deleteId}`, config);
      setModalVisible(false);
      setDeleteId(null);
      fetchEventos();
    } catch (err) {
      console.error(err);
    }
  };

  // NUEVO: Abrir modal de detalle
  const abrirModal = (evento) => {
    setModalEvento(evento);
  };

  // NUEVO: Función opcional al comprar
  const handleCompraExitosa = (compra) => {
    fetchEventos(); // actualizar eventos si es necesario
  };

  return (
    <div className="eventos-section">
      {role === "admin" && <button onClick={startCreate} className="btn-crear">Crear Evento</button>}

      {(createMode || editEvent) && (
        <EventoForm
          form={form}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
          tiposBoletos={tiposBoletos}
          role={role}
          vendedores={vendedores}
        />
      )}

      <EventosList
        eventos={eventos}
        role={role}
        userId={userId}
        onEdit={startEdit}
        onDelete={confirmDelete}
        onDetalle={abrirModal} // PASAR LA FUNCION AL LISTADO
      />

      {modalVisible && (
        <ConfirmModal
          message="¿Seguro que deseas eliminar este evento?"
          onConfirm={handleDelete}
          onCancel={() => setModalVisible(false)}
        />
      )}

      {/* NUEVO: Modal de detalle */}
      {modalEvento && (
        <EventoDetalle
          evento={modalEvento}
          onClose={() => setModalEvento(null)}
          token={token}                    // ✅ Pasamos el token
          onCompraExitosa={handleCompraExitosa}
        />
      )}
    </div>
  );
};

export default Eventos;
