import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Procedure } from '../types';
import { MOCK_PROCEDURES } from '../data/mockProcedures';
import './ListPages.css';

export function ProceduresPage() {
  const { isAdmin } = useAuth();
  const [procedures, setProcedures] = useState<Procedure[]>([]);
  const [filteredProcedures, setFilteredProcedures] = useState<Procedure[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const proceduresPerPage = 10;

  useEffect(() => {
    setProcedures(MOCK_PROCEDURES);
    setFilteredProcedures(MOCK_PROCEDURES);
  }, []);

  // Filtrar por búsqueda
  useEffect(() => {
    let filtered = procedures;

    if (searchTerm) {
      filtered = filtered.filter(procedure =>
        procedure.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        procedure.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        procedure.code.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProcedures(filtered);
    setCurrentPage(1);
  }, [searchTerm, procedures]);

  // Paginación
  const indexOfLastProcedure = currentPage * proceduresPerPage;
  const indexOfFirstProcedure = indexOfLastProcedure - proceduresPerPage;
  const currentProcedures = filteredProcedures.slice(indexOfFirstProcedure, indexOfLastProcedure);
  const totalPages = Math.ceil(filteredProcedures.length / proceduresPerPage);

  return (
    <div className="list-page">
      <div className="page-header">
        <div>
          <h1>Procedimientos Médicos</h1>
          <p className="page-subtitle">
            Total: {filteredProcedures.length} procedimiento{filteredProcedures.length !== 1 ? 's' : ''}
          </p>
        </div>
        {isAdmin() && (
          <button className="btn btn-primary">
            ➕ Nuevo Procedimiento
          </button>
        )}
      </div>

      <div className="filters">
        <input
          type="text"
          placeholder="Buscar por nombre, código o descripción..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Código</th>
              <th>Nombre</th>
              <th>Descripción</th>
              <th>Duración</th>
              <th>Precio</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {currentProcedures.length === 0 ? (
              <tr>
                <td colSpan={6} className="empty-state">
                  No se encontraron procedimientos
                </td>
              </tr>
            ) : (
              currentProcedures.map((procedure) => (
                <tr key={procedure.id}>
                  <td className="monospace">{procedure.code}</td>
                  <td>{procedure.name}</td>
                  <td>{procedure.description}</td>
                  <td>{procedure.estimatedDuration} min</td>
                  <td>${procedure.price.toLocaleString()}</td>
                  <td>
                    <button className="btn-icon" title="Ver detalles">
                      👁️
                    </button>
                    {isAdmin() && (
                      <>
                        <button className="btn-icon" title="Editar">
                          ✏️
                        </button>
                        <button className="btn-icon" title="Eliminar">
                          🗑️
                        </button>
                      </>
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
