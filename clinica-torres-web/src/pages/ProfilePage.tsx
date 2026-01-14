import { useAuth } from '../contexts/AuthContext';
import './ProfilePage.css';

export function ProfilePage() {
  const { user } = useAuth();

  if (!user) return null;

  const getRoleBadge = (role: string) => {
    const roleConfig: Record<string, { label: string; className: string }> = {
      ADMIN: { label: 'Administrador', className: 'badge-danger' },
      DOCTOR: { label: 'Doctor', className: 'badge-success' },
      PATIENT: { label: 'Paciente', className: 'badge-warning' },
    };
    const config = roleConfig[role] || { label: role, className: 'badge-default' };
    return <span className={`badge ${config.className}`}>{config.label}</span>;
  };

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="profile-avatar">
          {user.firstName[0]}{user.lastName[0]}
        </div>
        <div>
          <h1>{user.firstName} {user.lastName}</h1>
          <p className="profile-email">{user.email}</p>
          {getRoleBadge(user.role)}
        </div>
      </div>

      <div className="profile-section">
        <h2>Información Personal</h2>
        <div className="info-grid">
          <div className="info-item">
            <label>Nombre</label>
            <p>{user.firstName}</p>
          </div>
          <div className="info-item">
            <label>Apellido</label>
            <p>{user.lastName}</p>
          </div>
          <div className="info-item">
            <label>Correo Electrónico</label>
            <p>{user.email}</p>
          </div>
          <div className="info-item">
            <label>Rol</label>
            <p>{user.role}</p>
          </div>
          <div className="info-item">
            <label>ID de Usuario</label>
            <p className="monospace">{user.id}</p>
          </div>
        </div>
      </div>

      <div className="profile-section">
        <h2>Permisos del Rol</h2>
        <div className="permissions-grid">
          {user.role === 'ADMIN' && (
            <>
              <div className="permission-card">
                <span className="permission-icon">✅</span>
                <p>Ver todas las historias clínicas</p>
              </div>
              <div className="permission-card">
                <span className="permission-icon">✅</span>
                <p>Crear historias clínicas</p>
              </div>
              <div className="permission-card">
                <span className="permission-icon">✅</span>
                <p>Editar historias clínicas</p>
              </div>
              <div className="permission-card">
                <span className="permission-icon">✅</span>
                <p>Eliminar historias clínicas</p>
              </div>
              <div className="permission-card">
                <span className="permission-icon">✅</span>
                <p>Gestionar usuarios</p>
              </div>
              <div className="permission-card">
                <span className="permission-icon">✅</span>
                <p>Ver reportes y estadísticas</p>
              </div>
            </>
          )}
          {user.role === 'DOCTOR' && (
            <>
              <div className="permission-card">
                <span className="permission-icon">✅</span>
                <p>Ver sus historias clínicas</p>
              </div>
              <div className="permission-card">
                <span className="permission-icon">✅</span>
                <p>Crear historias clínicas</p>
              </div>
              <div className="permission-card">
                <span className="permission-icon">✅</span>
                <p>Editar sus historias</p>
              </div>
              <div className="permission-card">
                <span className="permission-icon">✅</span>
                <p>Ver procedimientos</p>
              </div>
              <div className="permission-card">
                <span className="permission-icon">❌</span>
                <p>Eliminar historias</p>
              </div>
              <div className="permission-card">
                <span className="permission-icon">❌</span>
                <p>Gestionar usuarios</p>
              </div>
            </>
          )}
          {user.role === 'PATIENT' && (
            <>
              <div className="permission-card">
                <span className="permission-icon">✅</span>
                <p>Ver su historia clínica</p>
              </div>
              <div className="permission-card">
                <span className="permission-icon">✅</span>
                <p>Ver sus citas médicas</p>
              </div>
              <div className="permission-card">
                <span className="permission-icon">❌</span>
                <p>Crear historias clínicas</p>
              </div>
              <div className="permission-card">
                <span className="permission-icon">❌</span>
                <p>Editar historias</p>
              </div>
              <div className="permission-card">
                <span className="permission-icon">❌</span>
                <p>Eliminar historias</p>
              </div>
              <div className="permission-card">
                <span className="permission-icon">❌</span>
                <p>Acceso administrativo</p>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="profile-actions">
        <button className="btn btn-secondary">
          ✏️ Editar Perfil
        </button>
        <button className="btn btn-secondary">
          🔒 Cambiar Contraseña
        </button>
      </div>
    </div>
  );
}
