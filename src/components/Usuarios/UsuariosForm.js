import React from "react";

const UsuariosForm = ({ formUser, setFormUser, handleSubmit, editingUserId, loading }) => {
  return (
    <form onSubmit={handleSubmit} className="usuarios-form">
      <input
        placeholder="Nombre"
        value={formUser.nombre}
        onChange={e => setFormUser({ ...formUser, nombre: e.target.value })}
        required
      />
      <input
        placeholder="Email"
        type="email"
        value={formUser.email}
        onChange={e => setFormUser({ ...formUser, email: e.target.value })}
        required
      />
      <input
        placeholder="Password"
        type="password"
        value={formUser.password}
        onChange={e => setFormUser({ ...formUser, password: e.target.value })}
        required={!editingUserId}
      />
      <select
        value={formUser.role}
        onChange={e => setFormUser({ ...formUser, role: e.target.value })}
      >
        <option value="admin">Admin</option>
        <option value="vendedor">Vendedor</option>
        <option value="cliente">Cliente</option>
      </select>
      <button type="submit" disabled={loading}>
        {editingUserId ? "Actualizar" : "Crear"}
      </button>
    </form>
  );
};

export default UsuariosForm;
