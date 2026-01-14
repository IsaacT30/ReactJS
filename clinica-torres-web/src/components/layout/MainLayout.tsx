import { ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './MainLayout.css';

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const { user, logout, isAdmin, isDoctor, isPatient } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    if (window.confirm('¿Estás seguro que deseas cerrar sesión?')) {
      try {
        await logout();
        navigate('/login');
      } catch (error) {
        console.error('Error al cerrar sesión:', error);
      }
    }
  };

  const getRoleLabel = (role?: string) => {
    const labels: Record<string, string> = {
      ADMIN: 'Administrador',
      DOCTOR: 'Doctor',
      NURSE: 'Enfermera',
      RECEPTIONIST: 'Recepcionista',
      PATIENT: 'Paciente',
    };
    return labels[role || ''] || role;
  };

  return (
    <div className="layout">
      <header className="layout-header">
        <div className="header-content">
          <Link to="/dashboard" className="header-logo">
            <span className="logo-icon">🏥</span>
            <span className="logo-text">Clínica Torres</span>
          </Link>

          <nav className="header-nav">
            {isAdmin() && (
              <>
                <Link to="/medical-records" className="nav-link">
                  📋 Historias Clínicas
                </Link>
                <Link to="/procedures" className="nav-link">
                  💉 Procedimientos
                </Link>
                <Link to="/profile" className="nav-link">
                  👥 Usuarios
                </Link>
              </>
            )}

            {isDoctor() && (
              <>
                <Link to="/medical-records" className="nav-link">
                  📋 Mis Historias
                </Link>
                <Link to="/medical-records/new" className="nav-link">
                  ➕ Nueva Historia
                </Link>
                <Link to="/procedures" className="nav-link">
                  💉 Procedimientos
                </Link>
              </>
            )}

            {isPatient() && (
              <>
                <Link to="/medical-records" className="nav-link">
                  📋 Mi Historia
                </Link>
                <Link to="/procedures" className="nav-link">
                  💉 Mis Procedimientos
                </Link>
              </>
            )}

            <Link to="/profile" className="nav-link">
              👤 Mi Perfil
            </Link>
          </nav>

          <div className="header-user">
            {user && (
              <>
                <div className="user-info">
                  <div className="user-avatar">
                    {user.first_name[0]}{user.last_name[0] || user.first_name[1]}
                  </div>
                  <div className="user-details">
                    <span className="user-name">
                      {user.first_name} {user.last_name}
                    </span>
                    <span className="user-role">
                      {getRoleLabel(user.role)}
                    </span>
                  </div>
                </div>
                <button onClick={handleLogout} className="logout-button">
                  🚪
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="layout-main">
        {children}
      </main>

      <footer className="layout-footer">
        <p>© 2026 Clínica Torres - Sistema de Gestión de Historias Clínicas</p>
        <p>Versión 1.0.0</p>
      </footer>
    </div>
  );
}
