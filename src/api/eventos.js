import axios from "axios";

const API_URL = "http://localhost:4000/eventos/";

export const getEventos = async () => {
  return await axios.get(API_URL);
};

export const createEvento = async (evento) => {
  return await axios.post(API_URL, evento);
};

export const updateEvento = async (id, evento) => {
  return await axios.put(API_URL + id, evento);
};

export const deleteEvento = async (id) => {
  return await axios.delete(API_URL + id);
};
