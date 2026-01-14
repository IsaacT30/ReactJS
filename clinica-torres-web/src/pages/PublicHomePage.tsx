import { Link } from 'react-router-dom';
import './PublicHomePage.css';

export function PublicHomePage() {
  return (
    <div className="public-home">
      <header className="hero">
        <div className="hero-content">
          <h1>Clínica Torres</h1>
          <p className="hero-subtitle">Tu salud, nuestra prioridad</p>
          <div className="hero-actions">
            <Link to="/login" className="btn btn-primary">Iniciar Sesión</Link>
            <Link to="/register" className="btn btn-secondary">Registrarse</Link>
          </div>
        </div>
      </header>

      <section className="services">
        <h2>Nuestros Servicios</h2>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">🏥</div>
            <h3>Consultas Médicas</h3>
            <p>Atención médica general y especializada con los mejores profesionales</p>
          </div>
          <div className="service-card">
            <div className="service-icon">📋</div>
            <h3>Historias Clínicas</h3>
            <p>Gestión digital de historias clínicas para seguimiento completo</p>
          </div>
          <div className="service-card">
            <div className="service-icon">⚕️</div>
            <h3>Procedimientos</h3>
            <p>Amplia gama de procedimientos médicos y cirugías ambulatorias</p>
          </div>
          <div className="service-card">
            <div className="service-icon">🔬</div>
            <h3>Laboratorio</h3>
            <p>Análisis clínicos y pruebas de laboratorio con tecnología de punta</p>
          </div>
        </div>
      </section>

      <section className="about">
        <h2>Acerca de Nosotros</h2>
        <p>
          Clínica Torres es una institución médica con más de 20 años de experiencia 
          brindando servicios de salud de alta calidad. Contamos con un equipo de 
          profesionales altamente calificados y tecnología de vanguardia para 
          garantizar el mejor cuidado de nuestros pacientes.
        </p>
        <div className="stats">
          <div className="stat">
            <div className="stat-number">20+</div>
            <div className="stat-label">Años de experiencia</div>
          </div>
          <div className="stat">
            <div className="stat-number">50+</div>
            <div className="stat-label">Médicos especialistas</div>
          </div>
          <div className="stat">
            <div className="stat-number">10,000+</div>
            <div className="stat-label">Pacientes atendidos</div>
          </div>
        </div>
      </section>

      <section className="contact">
        <h2>Contacto</h2>
        <div className="contact-info">
          <div className="contact-item">
            <strong>📍 Dirección:</strong>
            <p>Av. Principal 123, Ciudad</p>
          </div>
          <div className="contact-item">
            <strong>📞 Teléfono:</strong>
            <p>(555) 123-4567</p>
          </div>
          <div className="contact-item">
            <strong>✉️ Email:</strong>
            <p>info@clinicatorres.com</p>
          </div>
          <div className="contact-item">
            <strong>🕒 Horario:</strong>
            <p>Lunes a Viernes: 8:00 - 20:00<br />Sábados: 9:00 - 14:00</p>
          </div>
        </div>
      </section>

      <footer className="public-footer">
        <p>&copy; 2024 Clínica Torres. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}
