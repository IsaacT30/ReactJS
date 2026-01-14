import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { MedicalRecord } from '../types';
import { MOCK_MEDICAL_RECORDS } from '../data/mockMedicalRecords';
import './ListPages.css';

export function MedicalRecordsPage() {
  const { user, isAdmin, isDoctor, isPatient } = useAuth();
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [filteredRecords, setFilteredRecords] = useState<MedicalRecord[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 10;

  useEffect(() => {
    // Cargar historias clínicas según el rol
    let data = [...MOCK_MEDICAL_RECORDS];

    if (isPatient() && user) {
      // Paciente solo ve sus propias historias
      data = data.filter(record => record.patientId === user.id);
    } else if (isDoctor() && user) {
      // Doctor ve las historias que ha creado
      data = data.filter(record => record.doctorId === user.id);
    }
    // Admin ve todas las historias

    setRecords(data);
    setFilteredRecords(data);
  }, [user, isAdmin, isDoctor, isPatient]);

  // Filtrar por búsqueda y estado
  useEffect(() => {
    let filtered = records;

    // Filtrar por término de búsqueda
    if (searchTerm) {
      filtered = filtered.filter(record =>
        record.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.diagnosis.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.id.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filtrar por estado
    if (statusFilter !== 'all') {
      filtered = filtered.filter(record => record.status === statusFilter);
    }

    setFilteredRecords(filtered);
    setCurrentPage(1);
  }, [searchTerm, statusFilter, records]);

  // Paginación
  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = filteredRecords.slice(indexOfFirstRecord, indexOfLastRecord);
  const totalPages = Math.ceil(filteredRecords.length / recordsPerPage);

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { label: string; className: string }> = {
      active: { label: 'Activa', className: 'badge-success' },
      in_progress: { label: 'En Proceso', className: 'badge-warning' },
      closed: { label: 'Cerrada', className: 'badge-danger' },
    };
    const config = statusConfig[status] || { label: status, className: 'badge-default' };
    return <span className={`badge ${config.className}`}>{config.label}</span>;
  };

  return (
    <div className="list-page">
      <div className="page-header">
        <div>
          <h1>
            {isAdmin() && 'Historias Clínicas'}
            {isDoctor() && 'Mis Historias Clínicas'}
            {isPatient() && 'Mi Historia Clínica'}
          </h1>
          <p className="page-subtitle">
            Total: {filteredRecords.length} registro{filteredRecords.length !== 1 ? 's' : ''}
          </p>
        </div>
        {(isAdmin() || isDoctor()) && (
          <Link to="/medical-records/new" className="btn btn-primary">
            ➕ Nueva Historia
          </Link>
        )}
      </div>

      <div className="filters">
        <input
          type="text"
          placeholder="Buscar por paciente, diagnóstico o ID..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="filter-select"
        >
          <option value="all">Todos los estados</option>
          <option value="active">Activa</option>
          <option value="in_progress">En Proceso</option>
          <option value="closed">Cerrada</option>
        </select>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Paciente</th>
              <th>Diagnóstico</th>
              <th>Estado</th>
              <th>Fecha</th>
              {!isPatient() && <th>Doctor</th>}
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {currentRecords.length === 0 ? (
              <tr>
                <td colSpan={isPatient() ? 6 : 7} className="empty-state">
                  No se encontraron historias clínicas
                </td>
              </tr>
            ) : (
              currentRecords.map((record) => (
                <tr key={record.id}>
                  <td className="monospace">{record.id.substring(0, 8)}</td>
                  <td>{record.patientName}</td>
                  <td>{record.diagnosis}</td>
                  <td>{getStatusBadge(record.status)}</td>
                  <td>{new Date(record.createdAt).toLocaleDateString()}</td>
                  {!isPatient() && <td>{record.doctorName}</td>}
                  <td>
                    <button className="btn-icon" title="Ver detalles">
                      👁️
                    </button>
                    {(isAdmin() || (isDoctor() && record.doctorId === user?.id)) && (
                      <button className="btn-icon" title="Editar">
                        ✏️
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="btn btn-secondary"
          >
            ← Anterior
          </button>
          <span className="pagination-info">
            Página {currentPage} de {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="btn btn-secondary"
          >
            Siguiente →
          </button>
        </div>
      )}
    </div>
  );
}
