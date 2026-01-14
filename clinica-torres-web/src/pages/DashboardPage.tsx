import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './DashboardPage.css';

export function DashboardPage() {
  const { user, isAdmin, isDoctor, isPatient } = useAuth();

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1>Bienvenido, {user?.firstName} {user?.lastName}</h1>
        <p className="dashboard-subtitle">
          {isAdmin() && 'Panel de Administración'}
          {isDoctor() && 'Panel del Doctor'}
          {isPatient() && 'Portal del Paciente'}
        </p>
      </div>

      <div className="dashboard-grid">
        {/* Admin puede ver todas las historias */}
        {isAdmin() && (
          <>
            <Link to="/medical-records" className="dashboard-card">
              <div className="card-icon">📋</div>
              <h3>Historias Clínicas</h3>
              <p>Ver y gestionar todas las historias clínicas</p>
              <span className="card-arrow">→</span>
            </Link>

            <Link to="/procedures" className="dashboard-card">
              <div className="card-icon">⚕️</div>
              <h3>Procedimientos</h3>
              <p>Gestionar procedimientos médicos</p>
              <span className="card-arrow">→</span>
            </Link>

            <div className="dashboard-card dashboard-card-info">
              <div className="card-icon">👥</div>
              <h3>Usuarios</h3>
              <p>Sistema de gestión de usuarios (próximamente)</p>
            </div>

            <div className="dashboard-card dashboard-card-info">
              <div className="card-icon">📊</div>
              <h3>Reportes</h3>
              <p>Estadísticas y reportes (próximamente)</p>
            </div>
          </>
        )}

        {/* Doctor puede ver sus historias y crear nuevas */}
        {isDoctor() && (
          <>
            <Link to="/medical-records" className="dashboard-card">
              <div className="card-icon">📋</div>
              <h3>Mis Historias Clínicas</h3>
              <p>Ver las historias clínicas que has creado</p>
              <span className="card-arrow">→</span>
            </Link>

            <Link to="/medical-records/new" className="dashboard-card">
              <div className="card-icon">➕</div>
              <h3>Nueva Historia Clínica</h3>
              <p>Crear una nueva historia clínica para un paciente</p>
              <span className="card-arrow">→</span>
            </Link>

            <Link to="/procedures" className="dashboard-card">
              <div className="card-icon">⚕️</div>
              <h3>Procedimientos</h3>
              <p>Ver procedimientos médicos</p>
              <span className="card-arrow">→</span>
            </Link>

            <Link to="/profile" className="dashboard-card">
              <div className="card-icon">👤</div>
              <h3>Mi Perfil</h3>
              <p>Ver y editar información personal</p>
              <span className="card-arrow">→</span>
            </Link>
          </>
        )}

        {/* Paciente solo puede ver su historia */}
        {isPatient() && (
          <>
            <Link to="/medical-records" className="dashboard-card">
              <div className="card-icon">📋</div>
              <h3>Mi Historia Clínica</h3>
              <p>Ver tu historia clínica y diagnósticos</p>
              <span className="card-arrow">→</span>
            </Link>

            <div className="dashboard-card dashboard-card-info">
              <div className="card-icon">📅</div>
              <h3>Citas</h3>
              <p>Próximas citas médicas (próximamente)</p>
            </div>

            <div className="dashboard-card dashboard-card-info">
              <div className="card-icon">💊</div>
              <h3>Medicamentos</h3>
              <p>Recetas y medicamentos (próximamente)</p>
            </div>

            <Link to="/profile" className="dashboard-card">
              <div className="card-icon">👤</div>
              <h3>Mi Perfil</h3>
              <p>Ver y editar información personal</p>
              <span className="card-arrow">→</span>
            </Link>
          </>
        )}
      </div>

      <div className="dashboard-info">
        <div className="info-card">
          <h3>💡 Información del Sistema</h3>
          <ul>
            <li>Este sistema gestiona historias clínicas de forma digital</li>
            <li>Los datos están protegidos con autenticación JWT</li>
            <li>Cada rol tiene permisos específicos de acceso</li>
            <li>Puedes cerrar sesión desde el botón en la parte superior</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
