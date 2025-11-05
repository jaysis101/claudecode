import './SecurityLevelFilter.css';

function SecurityLevelFilter({ selectedSL, onSelectSL }) {
  const securityLevels = [
    { value: 'SL1', label: 'SL-1', description: 'Protection against casual or coincidental violation' },
    { value: 'SL2', label: 'SL-2', description: 'Protection against intentional violation using simple means' },
    { value: 'SL3', label: 'SL-3', description: 'Protection against intentional violation using sophisticated means' },
    { value: 'SL4', label: 'SL-4', description: 'Protection against intentional violation using sophisticated means with extended resources' }
  ];

  return (
    <div className="security-level-filter">
      <label htmlFor="sl-select" className="filter-label">
        Filter by Security Level:
      </label>
      <div className="select-wrapper">
        <select
          id="sl-select"
          value={selectedSL || ''}
          onChange={(e) => onSelectSL(e.target.value || null)}
          className="sl-select"
        >
          <option value="">All Security Levels</option>
          {securityLevels.map(sl => (
            <option key={sl.value} value={sl.value} title={sl.description}>
              {sl.label} - {sl.description}
            </option>
          ))}
        </select>
      </div>
      {selectedSL && (
        <div className="active-filter-badge">
          Showing requirements for {selectedSL}
        </div>
      )}
    </div>
  );
}

export default SecurityLevelFilter;
