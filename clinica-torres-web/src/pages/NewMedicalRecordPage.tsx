import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './NewMedicalRecordPage.css';

export function NewMedicalRecordPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    patientName: '',
    patientAge: '',
    patientGender: 'M',
    diagnosis: '',
    treatment: '',
    symptoms: '',
    allergies: '',
    medications: '',
    notes: '',
  });

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // TODO: Llamar al API para crear la historia clínica
      // await medicalRecordService.create(formData);
      
      // Por ahora solo simulamos
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      alert('Historia clínica creada exitosamente');
      navigate('/medical-records');
    } catch (err: any) {
      setError(err.message || 'Error al crear la historia clínica');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="new-record-page">
      <div className="page-header">
        <h1>Nueva Historia Clínica</h1>
        <p className="page-subtitle">Complete el formulario para crear una nueva historia clínica</p>
      </div>

      {error && (
        <div className="alert alert-error">
          <span>⚠️</span>
          <p>{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="record-form">
        <div className="form-section">
          <h2>Información del Paciente</h2>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="patientName">Nombre Completo *</label>
              <input
                id="patientName"
                type="text"
                placeholder="Juan Pérez García"
                value={formData.patientName}
                onChange={(e) => handleChange('patientName', e.target.value)}
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="patientAge">Edad *</label>
              <input
                id="patientAge"
                type="number"
                placeholder="30"
                min="0"
                max="150"
                value={formData.patientAge}
                onChange={(e) => handleChange('patientAge', e.target.value)}
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="patientGender">Género *</label>
              <select
                id="patientGender"
                value={formData.patientGender}
                onChange={(e) => handleChange('patientGender', e.target.value)}
                required
                disabled={loading}
              >
                <option value="M">Masculino</option>
                <option value="F">Femenino</option>
                <option value="O">Otro</option>
              </select>
            </div>
          </div>
        </div>

        <div className="form-section">
          <h2>Información Médica</h2>
          
          <div className="form-group">
            <label htmlFor="diagnosis">Diagnóstico *</label>
            <input
              id="diagnosis"
              type="text"
              placeholder="Diagnóstico principal"
              value={formData.diagnosis}
              onChange={(e) => handleChange('diagnosis', e.target.value)}
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="symptoms">Síntomas</label>
            <textarea
              id="symptoms"
              placeholder="Descripción de los síntomas presentados"
              value={formData.symptoms}
              onChange={(e) => handleChange('symptoms', e.target.value)}
              rows={4}
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="treatment">Tratamiento *</label>
            <textarea
              id="treatment"
              placeholder="Tratamiento prescrito"
              value={formData.treatment}
              onChange={(e) => handleChange('treatment', e.target.value)}
              rows={4}
              required
              disabled={loading}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="allergies">Alergias</label>
              <input
                id="allergies"
                type="text"
                placeholder="Alergias conocidas"
                value={formData.allergies}
                onChange={(e) => handleChange('allergies', e.target.value)}
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="medications">Medicamentos Actuales</label>
              <input
                id="medications"
                type="text"
                placeholder="Medicamentos que toma actualmente"
                value={formData.medications}
                onChange={(e) => handleChange('medications', e.target.value)}
                disabled={loading}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="notes">Notas Adicionales</label>
            <textarea
              id="notes"
              placeholder="Cualquier información adicional relevante"
              value={formData.notes}
              onChange={(e) => handleChange('notes', e.target.value)}
              rows={4}
              disabled={loading}
            />
          </div>
        </div>

        <div className="form-actions">
          <button
            type="button"
            onClick={() => navigate('/medical-records')}
            className="btn btn-secondary"
            disabled={loading}
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Guardando...' : 'Crear Historia Clínica'}
          </button>
        </div>
      </form>

      <div className="info-box">
        <p><strong>Nota:</strong> Los campos marcados con * son obligatorios</p>
        <p>Doctor: {user?.firstName} {user?.lastName}</p>
      </div>
    </div>
  );
}
