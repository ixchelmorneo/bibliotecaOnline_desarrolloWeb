// src/pages/Admin.jsx
export default function Admin() {
  return (
    <div className="page admin-page">
      <h2>Panel de Administración</h2>
      <div className="admin-grid">
        <div className="admin-card">
          <h3>📊 Estadísticas</h3>
          <p>Ver métricas del sistema</p>
        </div>
        <div className="admin-card">
          <h3>📚 Gestionar Libros</h3>
          <p>Agregar/editar/eliminar libros</p>
        </div>
        <div className="admin-card">
          <h3>👥 Usuarios</h3>
          <p>Administrar usuarios del sistema</p>
        </div>
      </div>
    </div>
  );
}