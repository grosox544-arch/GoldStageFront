import React from "react";

const UsuariosList = ({ users, setFormUser, setEditingUserId, handleDelete }) => {
  return (
    <ul className="usuarios-list">
      {users.map(u => (
        <li key={u._id} className="usuarios-item">
          <div className="usuario-info">
            <span className="usuario-name">{u.nombre}</span>
            <span className="usuario-email">{u.email}</span>
          </div>
          <span className={`usuario-badge ${u.role?.name || u.role}`}>
            {u.role?.name || u.role}
          </span>
          <div className="usuarios-actions">
            <button
              className="usuarios-btn usuarios-btn-edit"
              onClick={() => {
                setFormUser({
                  nombre: u.nombre,
                  email: u.email,
                  password: "",
                  role: u.role?.name || u.role
                });
                setEditingUserId(u._id);
              }}
            >
              Editar
            </button>
            <button
              className="usuarios-btn usuarios-btn-delete"
              onClick={() => handleDelete(u._id)}
            >
              Eliminar
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default UsuariosList;
