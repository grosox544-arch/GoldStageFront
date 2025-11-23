import React, { useState } from "react";
import axios from "axios";
import "./Register.css";

const Register = ({ setShowRegister }) => {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!nombre || !email || !password) {
      setError("Todos los campos son obligatorios");
      return;
    }

    try {
      await axios.post("http://localhost:4000/auth/register", {
        nombre,
        email,
        password,
        role: "cliente" // 🔥 automático
      });

      setSuccess("Cuenta creada correctamente");
      setTimeout(() => setShowRegister(false), 1500);

    } catch (err) {
      setError(err.response?.data?.msg || "Error al registrar usuario");
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2>Crear Cuenta</h2>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <form onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Nombre completo"
            value={nombre}
            onChange={e => setNombre(e.target.value)}
            required
          />
          
          <input
            type="email"
            placeholder="Correo"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />

          <button type="submit">Registrarse</button>
        </form>

        <p onClick={() => setShowRegister(false)} className="back-login">
          Volver al login
        </p>
      </div>
    </div>
  );
};

export default Register;
