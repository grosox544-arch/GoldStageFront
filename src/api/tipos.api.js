import axios from "axios";

const API_URL = "http://localhost:4000/tipos"; // Asegúrate que es la URL correcta

// Función para obtener todos los tipos de boletos
export const getTiposBoletos = async (token) => {
  try {
    const res = await axios.get(API_URL, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  } catch (err) {
    console.error("Error al obtener tipos de boletos:", err.response?.data || err.message);
    throw err;
  }
};
