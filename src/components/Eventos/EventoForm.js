import React from "react";
import "./EventoForm.css";

const EventoForm = ({ form, handleChange, handleSubmit, tiposBoletos, role, vendedores }) => {
  return (
    <form onSubmit={handleSubmit} className="eventos-form">
      <input name="nombre" value={form.nombre} onChange={handleChange} required placeholder="Nombre" />
      <input name="artista" value={form.artista} onChange={handleChange} required placeholder="Artista" />
      <input type="date" name="fecha" value={form.fecha} onChange={handleChange} required />
      <input name="ubicacion" value={form.ubicacion} onChange={handleChange} required placeholder="Ubicación" />
      <input name="genero" value={form.genero} onChange={handleChange} required placeholder="Género" />

      <div className="eventos-checkbox">
        <strong>Tipos de Boletos:</strong>
        {tiposBoletos.map(t => (
          <label key={t._id}>
            <input
              type="checkbox"
              value={t.nombre}
              checked={form.tiposBoletos.includes(t.nombre)}
              onChange={handleChange}
            /> {t.nombre} (${t.precio})
          </label>
        ))}
      </div>

      {/* SOLO ADMIN PUEDE ASIGNAR VENDEDOR */}
      {role === "admin" && vendedores.length > 0 && (
        <div className="form-group">
          <label>Vendedor:</label>
          <select name="vendedor" value={form.vendedor || ""} onChange={handleChange} required>
            <option value="">--Selecciona un vendedor--</option>
            {vendedores.map(v => (
              <option key={v._id} value={v._id}>
                {v.nombre} ({v.email})
              </option>
            ))}
          </select>
        </div>
      )}

      <button type="submit" style={{ padding: "6px 12px", cursor: "pointer" }}>Guardar</button>
    </form>
  );
};

export default EventoForm;
