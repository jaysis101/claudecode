import { useState } from 'react';
import './RequirementsList.css';

function RequirementsList({ requirements, selectedSL, loading }) {
  const [expandedFR, setExpandedFR] = useState(null);
  const [expandedSR, setExpandedSR] = useState({});

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!requirements || !requirements.foundationalRequirements) {
    return <div className="no-data">No requirements data available</div>;
  }

  if (requirements.foundationalRequirements.length === 0) {
    return <div className="no-results">No requirements match your filter criteria</div>;
  }

  const toggleFR = (frId) => {
    setExpandedFR(expandedFR === frId ? null : frId);
  };

  const toggleSR = (srId) => {
    setExpandedSR(prev => ({
      ...prev,
      [srId]: !prev[srId]
    }));
  };

  const getSLBadgeClass = (required) => {
    return required ? 'sl-badge required' : 'sl-badge optional';
  };

  return (
    <div className="requirements-list">
      <div className="requirements-header">
        <h2>Foundational Requirements</h2>
        <div className="results-count">
          {requirements.foundationalRequirements.length} FRs found
        </div>
      </div>

      {requirements.foundationalRequirements.map(fr => (
        <div key={fr.id} className="fr-card">
          <div
            className="fr-header"
            onClick={() => toggleFR(fr.id)}
          >
            <div className="fr-title">
              <span className="fr-id">{fr.id}</span>
              <h3>{fr.name}</h3>
            </div>
            <div className="expand-icon">
              {expandedFR === fr.id ? '−' : '+'}
            </div>
          </div>

          <p className="fr-description">{fr.description}</p>

          {expandedFR === fr.id && (
            <div className="sr-list">
              <div className="sr-list-header">
                <h4>System Requirements ({fr.systemRequirements.length})</h4>
              </div>

              {fr.systemRequirements.map(sr => (
                <div key={sr.id} className="sr-card">
                  <div
                    className="sr-header"
                    onClick={() => toggleSR(sr.id)}
                  >
                    <div className="sr-title">
                      <span className="sr-id">{sr.id}</span>
                      <span className="sr-name">{sr.name}</span>
                    </div>
                    <div className="expand-icon-small">
                      {expandedSR[sr.id] ? '−' : '+'}
                    </div>
                  </div>

                  {expandedSR[sr.id] && (
                    <div className="sr-details">
                      <p className="sr-description">{sr.description}</p>

                      <div className="sl-requirements">
                        <h5>Security Level Requirements:</h5>
                        <div className="sl-grid">
                          {['SL1', 'SL2', 'SL3', 'SL4'].map(sl => (
                            <div
                              key={sl}
                              className={`sl-item ${selectedSL === sl ? 'highlighted' : ''}`}
                            >
                              <div className="sl-header">
                                <span className="sl-name">{sl}</span>
                                <span className={getSLBadgeClass(sr.securityLevels[sl]?.required)}>
                                  {sr.securityLevels[sl]?.required ? 'Required' : 'Optional'}
                                </span>
                              </div>

                              {sr.securityLevels[sl]?.enhancements?.length > 0 && (
                                <div className="enhancements">
                                  <strong>Enhancements:</strong>
                                  <ul>
                                    {sr.securityLevels[sl].enhancements.map((enhancement, idx) => (
                                      <li key={idx}>{enhancement}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default RequirementsList;
