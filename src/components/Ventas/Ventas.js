import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Ventas.css";

const Ventas = ({ token, role }) => {
  const [ventas, setVentas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) {
      setError("Debes iniciar sesión para ver tus compras");
      setLoading(false);
      return;
    }

    const fetchVentas = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await axios.get("http://localhost:4000/api/compras/mis-compras", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setVentas(res.data);
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.msg || "Error al cargar ventas");
      } finally {
        setLoading(false);
      }
    };

    fetchVentas();
  }, [token]);

  if (loading) return <p>Cargando ventas...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <section className="ventas-section">
      <h2>{role === "cliente" ? "Mis Compras" : "Ventas"}</h2>
      {ventas.length === 0 ? (
        <p>No hay registros.</p>
      ) : (
        <table className="ventas-table">
          <thead>
            <tr>
              {role !== "cliente" && <th>Cliente</th>}
              <th>Evento</th>
              <th>Cantidad</th>
              <th>Total</th>
              <th>Fecha</th>
            </tr>
          </thead>
          <tbody>
            {ventas.map(v => (
              <tr key={v._id}>
                {role !== "cliente" && <td>{v.usuario?.nombre || "Sin nombre"}</td>}
                <td>{v.evento?.nombre || "Sin evento"}</td>
                <td>{v.cantidad}</td>
                <td>${v.total}</td>
                <td>{new Date(v.fechaCompra).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
};

export default Ventas;
