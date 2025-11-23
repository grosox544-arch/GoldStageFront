import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import "./Perfil.css";

const Perfil = ({ token }) => {
  const [user, setUser] = useState(null);
  const [formUser, setFormUser] = useState({ nombre: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(""); // Para éxito o error

  // Configuración del header con el token
  const config = useMemo(() => ({
    headers: { Authorization: `Bearer ${token}` }
  }), [token]);

  // Obtener perfil al cargar
  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true);
      try {
        const res = await axios.get("http://localhost:4000/users/me", config);
        setUser(res.data);
        setFormUser({ nombre: res.data.nombre, email: res.data.email, password: "" });
        setMessage("");
      } catch (err) {
        setMessage(err.response?.data?.msg || "Error al cargar perfil");
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [config]);

  // Manejo de cambios en el formulario
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormUser({ ...formUser, [name]: value });
  };

  // Actualizar perfil
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const payload = { ...formUser };
      if (!payload.password) delete payload.password; // No actualizar si está vacío
      const res = await axios.put("http://localhost:4000/users/me", payload, config);
      setUser(res.data.user);
      setFormUser({ ...formUser, password: "" });
      setMessage("Perfil actualizado correctamente ✅");
    } catch (err) {
      setMessage(err.response?.data?.msg || "Error al actualizar perfil ❌");
    } finally {
      setLoading(false);
    }
  };

  if (loading && !user) return <p>Cargando perfil...</p>;

  return (
    <section className="perfil-section">
      <h2>Mi Perfil</h2>
      {message && <p className={message.includes("❌") ? "error" : "success"}>{message}</p>}
      <form className="perfil-form" onSubmit={handleSubmit}>
        <label>
          Nombre:
          <input
            type="text"
            name="nombre"
            value={formUser.nombre}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Email:
          <input
            type="email"
            name="email"
            value={formUser.email}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Contraseña:
          <input
            type="password"
            name="password"
            value={formUser.password}
            onChange={handleChange}
            placeholder="Dejar vacío si no quieres cambiarla"
          />
        </label>
        <button type="submit" disabled={loading}>
          {loading ? "Guardando..." : "Actualizar Perfil"}
        </button>
      </form>
    </section>
  );
};

export default Perfil;
