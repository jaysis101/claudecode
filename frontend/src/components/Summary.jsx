import './Summary.css';

function Summary({ summary }) {
  if (!summary) {
    return <div className="loading">Loading summary...</div>;
  }

  const securityLevels = [
    {
      id: 'SL1',
      name: 'Security Level 1',
      description: 'Protection against casual or coincidental violation',
      color: '#28a745'
    },
    {
      id: 'SL2',
      name: 'Security Level 2',
      description: 'Protection against intentional violation using simple means',
      color: '#ffc107'
    },
    {
      id: 'SL3',
      name: 'Security Level 3',
      description: 'Protection against intentional violation using sophisticated means',
      color: '#fd7e14'
    },
    {
      id: 'SL4',
      name: 'Security Level 4',
      description: 'Protection against intentional violation using sophisticated means with extended resources',
      color: '#dc3545'
    }
  ];

  return (
    <div className="summary-container">
      <div className="summary-header">
        <h2>Requirements Summary</h2>
        <div className="standard-info">
          <span className="standard-name">{summary.standard}</span>
          <span className="standard-version">Version {summary.version}</span>
        </div>
      </div>

      <div className="summary-stats">
        <div className="stat-card primary">
          <div className="stat-number">{summary.totalFRs}</div>
          <div className="stat-label">Foundational Requirements</div>
        </div>

        <div className="stat-card primary">
          <div className="stat-number">{summary.totalSRs}</div>
          <div className="stat-label">System Requirements</div>
        </div>
      </div>

      <div className="sl-breakdown">
        <h3>Requirements by Security Level</h3>

        <div className="sl-cards">
          {securityLevels.map(sl => {
            const slData = summary.bySecurityLevel[sl.id];
            const total = slData.required + slData.optional;

            return (
              <div key={sl.id} className="sl-summary-card">
                <div className="sl-summary-header" style={{ borderLeftColor: sl.color }}>
                  <div className="sl-badge-large" style={{ backgroundColor: sl.color }}>
                    {sl.id}
                  </div>
                  <div className="sl-info">
                    <h4>{sl.name}</h4>
                    <p>{sl.description}</p>
                  </div>
                </div>

                <div className="sl-stats">
                  <div className="sl-stat">
                    <div className="sl-stat-number required-color">
                      {slData.required}
                    </div>
                    <div className="sl-stat-label">Required</div>
                  </div>

                  <div className="sl-stat-divider">+</div>

                  <div className="sl-stat">
                    <div className="sl-stat-number optional-color">
                      {slData.optional}
                    </div>
                    <div className="sl-stat-label">Optional</div>
                  </div>

                  <div className="sl-stat-divider">=</div>

                  <div className="sl-stat">
                    <div className="sl-stat-number total-color">
                      {total}
                    </div>
                    <div className="sl-stat-label">Total</div>
                  </div>
                </div>

                <div className="sl-progress">
                  <div
                    className="sl-progress-bar"
                    style={{
                      width: `${(slData.required / total) * 100}%`,
                      backgroundColor: sl.color
                    }}
                  >
                    {((slData.required / total) * 100).toFixed(0)}% Required
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="summary-note">
        <h4>About IEC 62443-3-3</h4>
        <p>
          IEC 62443-3-3 defines technical security requirements for industrial automation
          and control systems (IACS). These requirements are organized into 7 Foundational
          Requirements (FRs), each containing multiple System Requirements (SRs). The requirements
          are mapped to four Security Levels (SL-1 through SL-4), which correspond to the
          protection needs identified during an IEC 62443-3-2 risk assessment.
        </p>
      </div>
    </div>
  );
}

export default Summary;
