import React, { useState } from "react";
import "./EventoDetalle.css";

const EventoDetalle = ({ evento, onClose, onCompraExitosa }) => {
  const [cantidad, setCantidad] = useState(1);
  const [tipoBoleto, setTipoBoleto] = useState(evento.tiposBoletos[0]?._id || "");
  const [mensaje, setMensaje] = useState("");
  const [loading, setLoading] = useState(false);

  const selectedBoleto = evento.tiposBoletos.find(t => t._id === tipoBoleto) || evento.tiposBoletos[0];

  const handleComprar = () => {
    if (cantidad < 1) {
      setMensaje("Cantidad mínima: 1");
      return;
    }

    setLoading(true);

    // Aquí llamarías a tu API real en vez de usar setTimeout
    setTimeout(() => {
      setMensaje(`Compra de ${cantidad} boleto(s) de "${selectedBoleto.nombre}" realizada con éxito`);
      setLoading(false);

      if (onCompraExitosa) onCompraExitosa({ evento, tipoBoleto: selectedBoleto, cantidad });

      setTimeout(() => {
        setMensaje("");
        onClose();
      }, 1500);
    }, 1000);
  };

  // Función para cerrar cuando se hace clic en el overlay
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="evento-detalle-overlay" onClick={handleOverlayClick}>
      <div className="evento-detalle-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        
        <h2>{evento.nombre}</h2>
        <p><strong>Artista:</strong> {evento.artista}</p>
        <p><strong>Ubicación:</strong> {evento.ubicacion}</p>
        <p><strong>Fecha:</strong> {evento.fecha.split("T")[0]}</p>

        <div className="form-group">
          <label>Tipo de boleto:</label>
          <select value={tipoBoleto} onChange={e => setTipoBoleto(e.target.value)}>
            {evento.tiposBoletos.map(t => (
              <option key={t._id} value={t._id}>{t.nombre} ({t.precio} bs)</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Cantidad:</label>
          <input
            type="number"
            min="1"
            value={cantidad}
            onChange={e => setCantidad(Number(e.target.value))}
          />
        </div>

        <div className="total-section">
          <p><strong>Total: {selectedBoleto ? selectedBoleto.precio * cantidad : 0} bs</strong></p>
        </div>

        <button 
          className="btn-comprar" 
          onClick={handleComprar} 
          disabled={loading}
        >
          {loading ? "Procesando..." : "Comprar Boletos"}
        </button>

        {mensaje && <p className="mensaje-compra">{mensaje}</p>}
      </div>
    </div>
  );
};

export default EventoDetalle;