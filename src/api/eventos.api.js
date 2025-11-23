import axios from "axios";

// Base URL de tu backend
const API_URL = "http://localhost:4000/eventos";

// Función para obtener todos los eventos
export const getEventos = async (token) => {
  const res = await axios.get(API_URL, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

// Función para crear un nuevo evento (solo admin)
export const createEvento = async (token, eventoData) => {
  const res = await axios.post(API_URL, eventoData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

// Función para actualizar un evento
export const updateEvento = async (token, id, eventoData) => {
  const res = await axios.put(`${API_URL}/${id}`, eventoData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

// Función para eliminar un evento
export const deleteEvento = async (token, id) => {
  const res = await axios.delete(`${API_URL}/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};
