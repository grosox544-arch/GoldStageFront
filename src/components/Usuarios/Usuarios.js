import React, { useState, useEffect, useCallback, useMemo } from "react";
import axios from "axios";
import UsuariosForm from "./UsuariosForm";
import UsuariosList from "./UsuariosList";
import "./Usuarios.css";

const Usuarios = ({ token, role }) => {
  const [users, setUsers] = useState([]);
  const [formUser, setFormUser] = useState({ nombre: "", email: "", password: "", role: "cliente" });
  const [editingUserId, setEditingUserId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const axiosInstance = useMemo(() => axios.create({
    baseURL: "http://localhost:4000/users",
    headers: { Authorization: `Bearer ${token}` }
  }), [token]);

  const fetchUsers = useCallback(async () => {
    if (!token || role !== "admin") return;
    try {
      const res = await axiosInstance.get("/");
      setUsers(res.data);
    } catch (err) {
      setError(err.response?.data?.msg || "Error al cargar usuarios");
    }
  }, [token, role, axiosInstance]);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formUser.nombre || !formUser.email || (!formUser.password && !editingUserId)) {
      setError("Completa todos los campos obligatorios");
      return;
    }
    setLoading(true);
    try {
      let res;
      if (editingUserId) {
        const payload = { ...formUser };
        if (!payload.password) delete payload.password;
        res = await axiosInstance.put(`/${editingUserId}`, payload);
        setUsers(users.map(u => u._id === editingUserId ? res.data.user : u));
        setEditingUserId(null);
      } else {
        res = await axiosInstance.post("/", formUser);
        setUsers([...users, res.data.user]);
      }
      setFormUser({ nombre: "", email: "", password: "", role: "cliente" });
      setError("");
    } catch (err) {
      setError(err.response?.data?.msg || "Error al guardar usuario");
    } finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este usuario?")) return;
    try {
      await axiosInstance.delete(`/${id}`);
      setUsers(users.filter(u => u._id !== id));
    } catch (err) {
      setError(err.response?.data?.msg || "Error al eliminar usuario");
    }
  };

  if (role !== "admin") return <p style={{ color: "red" }}>No tienes permisos para ver esta sección</p>;

  return (
    <section className="usuarios-section">
      <h2>Usuarios ({users.length})</h2>
      {error && <p className="error-msg">{error}</p>}
      <UsuariosForm
        formUser={formUser}
        setFormUser={setFormUser}
        handleSubmit={handleSubmit}
        editingUserId={editingUserId}
        loading={loading}
      />
      <UsuariosList
        users={users}
        setFormUser={setFormUser}
        setEditingUserId={setEditingUserId}
        handleDelete={handleDelete}
      />
    </section>
  );
};

export default Usuarios;
