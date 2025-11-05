import { requirementsAPI } from '../services/api';
import './ExportButton.css';

function ExportButton({ selectedSL }) {
  const handleExport = () => {
    const url = requirementsAPI.getExportURL(selectedSL);
    window.open(url, '_blank');
  };

  return (
    <button onClick={handleExport} className="export-button">
      <span className="export-icon">⬇</span>
      Export to CSV
      {selectedSL && <span className="export-sl-badge">({selectedSL})</span>}
    </button>
  );
}

export default ExportButton;
