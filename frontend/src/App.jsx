import { useState, useEffect } from 'react';
import { requirementsAPI } from './services/api';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import SecurityLevelFilter from './components/SecurityLevelFilter';
import RequirementsList from './components/RequirementsList';
import Summary from './components/Summary';
import ExportButton from './components/ExportButton';
import './App.css';

function App() {
  const [requirements, setRequirements] = useState(null);
  const [filteredRequirements, setFilteredRequirements] = useState(null);
  const [selectedSL, setSelectedSL] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [view, setView] = useState('all'); // 'all' or 'summary'

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [reqData, summaryData] = await Promise.all([
        requirementsAPI.getAllRequirements(),
        requirementsAPI.getSummary()
      ]);
      setRequirements(reqData.data);
      setFilteredRequirements(reqData.data);
      setSummary(summaryData.data);
      setError(null);
    } catch (err) {
      setError('Failed to load requirements data. Please ensure the backend server is running.');
      console.error('Error loading data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSLFilter = async (sl) => {
    if (!sl) {
      setSelectedSL(null);
      setFilteredRequirements(requirements);
      setSearchQuery('');
      return;
    }

    try {
      setLoading(true);
      setSelectedSL(sl);
      setSearchQuery('');
      const data = await requirementsAPI.getRequirementsBySL(sl);
      setFilteredRequirements({
        ...requirements,
        foundationalRequirements: data.data
      });
    } catch (err) {
      setError('Failed to filter requirements');
      console.error('Error filtering:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query) => {
    setSearchQuery(query);

    if (!query.trim()) {
      if (selectedSL) {
        handleSLFilter(selectedSL);
      } else {
        setFilteredRequirements(requirements);
      }
      return;
    }

    try {
      setLoading(true);
      const data = await requirementsAPI.searchRequirements(query);

      // Convert search results back to the standard format
      const searchResults = {
        ...requirements,
        foundationalRequirements: data.results.foundationalRequirements
      };

      setFilteredRequirements(searchResults);
    } catch (err) {
      setError('Failed to search requirements');
      console.error('Error searching:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading && !requirements) {
    return (
      <div className="container">
        <div className="loading">Loading requirements data...</div>
      </div>
    );
  }

  if (error && !requirements) {
    return (
      <div className="container">
        <div className="error">{error}</div>
        <button onClick={loadData} className="retry-button">Retry</button>
      </div>
    );
  }

  return (
    <div className="app">
      <Header />

      <div className="container">
        <div className="controls-section">
          <div className="view-toggle">
            <button
              className={view === 'all' ? 'active' : ''}
              onClick={() => setView('all')}
            >
              Browse Requirements
            </button>
            <button
              className={view === 'summary' ? 'active' : ''}
              onClick={() => setView('summary')}
            >
              Summary
            </button>
          </div>

          {view === 'all' && (
            <>
              <SearchBar
                onSearch={handleSearch}
                searchQuery={searchQuery}
              />

              <div className="filter-export-row">
                <SecurityLevelFilter
                  selectedSL={selectedSL}
                  onSelectSL={handleSLFilter}
                />

                <ExportButton selectedSL={selectedSL} />
              </div>
            </>
          )}
        </div>

        {error && <div className="error-banner">{error}</div>}

        {view === 'all' ? (
          <RequirementsList
            requirements={filteredRequirements}
            selectedSL={selectedSL}
            loading={loading}
          />
        ) : (
          <Summary summary={summary} />
        )}
      </div>
    </div>
  );
}

export default App;
