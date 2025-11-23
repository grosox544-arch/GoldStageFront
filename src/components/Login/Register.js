import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Login.css"; // usa los mismos estilos del login

const Register = ({ setToken, setRole }) => {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rolClienteId, setRolClienteId] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // 1️⃣ Obtener automáticamente el rol "cliente" del backend
  useEffect(() => {
    const fetchRole = async () => {
      try {
        const res = await axios.get("http://localhost:4000/roles");
        const cliente = res.data.find(r => r.nombre === "cliente");

        if (cliente) setRolClienteId(cliente._id);
      } catch (err) {
        console.error("Error obteniendo rol cliente", err);
      }
    };

    fetchRole();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!nombre || !email || !password) {
      setError("Completa todos los campos");
      setLoading(false);
      return;
    }

    try {
      const res = await axios.post("http://localhost:4000/auth/register", {
        nombre,
        email,
        password,
        role: rolClienteId, // 👈 enviamos el rol cliente automáticamente
      });

      // Guardar token y rol
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);

      setToken(res.data.token);
      setRole(res.data.user.role);

      alert("Cuenta creada correctamente");

    } catch (err) {
      setError(err.response?.data?.msg || "Error al crear cuenta");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="logo">
          <h2>Crear Cuenta</h2>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form className="login-form" onSubmit={handleSubmit}>

          <div className="input-group">
            <input
              type="text"
              placeholder="Nombre completo"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <input
              type="email"
              placeholder="Correo electrónico"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <input
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Creando..." : "Registrarse"}
          </button>

        </form>

        <div className="login-links">
          <a href="/login">¿Ya tienes una cuenta? Inicia sesión</a>
        </div>
      </div>
    </div>
  );
};

export default Register;
