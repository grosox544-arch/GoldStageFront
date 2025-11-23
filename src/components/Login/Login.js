import React, { useState } from "react";
import axios from "axios";
import "./Login.css";

const LoginRegister = ({ setToken, setRole }) => {
  const [isLogin, setIsLogin] = useState(true); // true = login, false = register
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nombre, setNombre] = useState(""); // solo para registro
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const toggleForm = () => {
    setIsLogin(!isLogin);
    setError("");
    setEmail("");
    setPassword("");
    setNombre("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!email || !password || (!isLogin && !nombre)) {
      setError("Completa todos los campos");
      setLoading(false);
      return;
    }

    try {
      if (isLogin) {
        // LOGIN
        const res = await axios.post("http://localhost:4000/auth/login", { email, password });
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("role", res.data.user.role);
        setToken(res.data.token);
        setRole(res.data.user.role);
      } else {
        // REGISTER (rol cliente automático)
        const res = await axios.post("http://localhost:4000/auth/register", {
          nombre,
          email,
          password,
          role: "cliente" // solo frontend, backend debe aceptar string o ObjectId por default
        });
        alert("Registro exitoso, ahora inicia sesión");
        toggleForm();
      }

      setEmail("");
      setPassword("");
      setNombre("");

    } catch (err) {
      setError(err.response?.data?.msg || "Error de conexión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>{isLogin ? "Iniciar Sesión" : "Crear Cuenta"}</h2>

        {error && <p className="login-error">{error}</p>}

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="input-group">
              <input
                type="text"
                placeholder="Nombre completo"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />
            </div>
          )}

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
            {loading ? "Cargando..." : isLogin ? "Ingresar" : "Registrarse"}
          </button>
        </form>

        <p className="toggle-link">
          {isLogin ? "¿No tienes cuenta?" : "¿Ya tienes cuenta?"}{" "}
          <span onClick={toggleForm} style={{ cursor: "pointer", color: "#ffb300" }}>
            {isLogin ? "Regístrate" : "Inicia sesión"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default LoginRegister;
