const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Load IEC 62443-3-3 requirements data
const requirementsData = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'data', 'iec62443-3-3-requirements.json'), 'utf8')
);

// Routes

// GET /api/requirements - Get all foundational requirements
app.get('/api/requirements', (req, res) => {
  try {
    res.json({
      success: true,
      data: requirementsData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching requirements',
      error: error.message
    });
  }
});

// GET /api/requirements/fr/:frId - Get specific foundational requirement
app.get('/api/requirements/fr/:frId', (req, res) => {
  try {
    const { frId } = req.params;
    const fr = requirementsData.foundationalRequirements.find(
      fr => fr.id.toLowerCase() === frId.toLowerCase()
    );

    if (!fr) {
      return res.status(404).json({
        success: false,
        message: `Foundational Requirement ${frId} not found`
      });
    }

    res.json({
      success: true,
      data: fr
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching foundational requirement',
      error: error.message
    });
  }
});

// GET /api/requirements/sr/:srId - Get specific system requirement
app.get('/api/requirements/sr/:srId', (req, res) => {
  try {
    const { srId } = req.params;
    let foundSR = null;
    let foundFR = null;

    for (const fr of requirementsData.foundationalRequirements) {
      const sr = fr.systemRequirements.find(
        sr => sr.id.toLowerCase() === srId.toLowerCase()
      );
      if (sr) {
        foundSR = sr;
        foundFR = fr;
        break;
      }
    }

    if (!foundSR) {
      return res.status(404).json({
        success: false,
        message: `System Requirement ${srId} not found`
      });
    }

    res.json({
      success: true,
      data: {
        systemRequirement: foundSR,
        foundationalRequirement: {
          id: foundFR.id,
          name: foundFR.name
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching system requirement',
      error: error.message
    });
  }
});

// GET /api/requirements/by-sl/:securityLevel - Filter requirements by Security Level
app.get('/api/requirements/by-sl/:securityLevel', (req, res) => {
  try {
    const { securityLevel } = req.params;
    const sl = securityLevel.toUpperCase();

    if (!['SL1', 'SL2', 'SL3', 'SL4'].includes(sl)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid security level. Must be SL1, SL2, SL3, or SL4'
      });
    }

    const filteredRequirements = requirementsData.foundationalRequirements.map(fr => {
      const filteredSRs = fr.systemRequirements.filter(sr => {
        return sr.securityLevels[sl] && sr.securityLevels[sl].required;
      });

      return {
        id: fr.id,
        name: fr.name,
        description: fr.description,
        systemRequirements: filteredSRs
      };
    }).filter(fr => fr.systemRequirements.length > 0);

    res.json({
      success: true,
      securityLevel: sl,
      data: filteredRequirements,
      summary: {
        totalFRs: filteredRequirements.length,
        totalSRs: filteredRequirements.reduce((sum, fr) => sum + fr.systemRequirements.length, 0)
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error filtering requirements by security level',
      error: error.message
    });
  }
});

// GET /api/search - Search requirements
app.get('/api/search', (req, res) => {
  try {
    const { q, type } = req.query;

    if (!q) {
      return res.status(400).json({
        success: false,
        message: 'Search query parameter "q" is required'
      });
    }

    const query = q.toLowerCase();
    const results = {
      foundationalRequirements: [],
      systemRequirements: []
    };

    requirementsData.foundationalRequirements.forEach(fr => {
      // Search in FR
      if (
        fr.id.toLowerCase().includes(query) ||
        fr.name.toLowerCase().includes(query) ||
        fr.description.toLowerCase().includes(query)
      ) {
        if (!type || type === 'fr') {
          results.foundationalRequirements.push(fr);
        }
      }

      // Search in SRs
      fr.systemRequirements.forEach(sr => {
        if (
          sr.id.toLowerCase().includes(query) ||
          sr.name.toLowerCase().includes(query) ||
          sr.description.toLowerCase().includes(query)
        ) {
          if (!type || type === 'sr') {
            results.systemRequirements.push({
              ...sr,
              parentFR: {
                id: fr.id,
                name: fr.name
              }
            });
          }
        }
      });
    });

    res.json({
      success: true,
      query: q,
      results: results,
      summary: {
        totalFRs: results.foundationalRequirements.length,
        totalSRs: results.systemRequirements.length
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error searching requirements',
      error: error.message
    });
  }
});

// GET /api/export/csv - Export requirements to CSV
app.get('/api/export/csv', (req, res) => {
  try {
    const { sl } = req.query;
    let csvData = 'FR ID,FR Name,SR ID,SR Name,SR Description,SL1 Required,SL2 Required,SL3 Required,SL4 Required\n';

    requirementsData.foundationalRequirements.forEach(fr => {
      fr.systemRequirements.forEach(sr => {
        // If SL filter is specified, only include SRs required for that SL
        if (sl) {
          const slUpper = sl.toUpperCase();
          if (!sr.securityLevels[slUpper]?.required) {
            return;
          }
        }

        const row = [
          fr.id,
          `"${fr.name}"`,
          sr.id,
          `"${sr.name}"`,
          `"${sr.description}"`,
          sr.securityLevels.SL1?.required ? 'Yes' : 'No',
          sr.securityLevels.SL2?.required ? 'Yes' : 'No',
          sr.securityLevels.SL3?.required ? 'Yes' : 'No',
          sr.securityLevels.SL4?.required ? 'Yes' : 'No'
        ].join(',');

        csvData += row + '\n';
      });
    });

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename=iec62443-3-3-requirements${sl ? '-' + sl.toLowerCase() : ''}.csv`);
    res.send(csvData);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error exporting to CSV',
      error: error.message
    });
  }
});

// GET /api/summary - Get requirements summary
app.get('/api/summary', (req, res) => {
  try {
    const summary = {
      standard: requirementsData.standard,
      version: requirementsData.version,
      totalFRs: requirementsData.foundationalRequirements.length,
      totalSRs: 0,
      bySecurityLevel: {
        SL1: { required: 0, optional: 0 },
        SL2: { required: 0, optional: 0 },
        SL3: { required: 0, optional: 0 },
        SL4: { required: 0, optional: 0 }
      }
    };

    requirementsData.foundationalRequirements.forEach(fr => {
      summary.totalSRs += fr.systemRequirements.length;

      fr.systemRequirements.forEach(sr => {
        ['SL1', 'SL2', 'SL3', 'SL4'].forEach(sl => {
          if (sr.securityLevels[sl]) {
            if (sr.securityLevels[sl].required) {
              summary.bySecurityLevel[sl].required++;
            } else {
              summary.bySecurityLevel[sl].optional++;
            }
          }
        });
      });
    });

    res.json({
      success: true,
      data: summary
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error generating summary',
      error: error.message
    });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'IEC 62443 Requirements Helper API is running',
    version: '0.1.0'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`IEC 62443 Requirements Helper API running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;
