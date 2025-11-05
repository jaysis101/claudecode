# IEC 62443-3-3 Requirements Helper

Version 0.1.0

A web-based tool for browsing and mapping IEC 62443-3-3 technical security requirements to Security Levels (SL 1-4) for use with IEC 62443-3-2 risk assessments.

## Overview

This application helps cybersecurity professionals, system integrators, and asset owners understand and apply the technical requirements defined in IEC 62443-3-3 when conducting IEC 62443-3-2 risk assessments for Industrial Automation and Control Systems (IACS).

### Key Features

- **Browse all 7 Foundational Requirements (FRs)** and their System Requirements (SRs)
- **Filter by Security Level** (SL-1, SL-2, SL-3, SL-4) to see applicable requirements
- **Search** across all requirements by keyword, ID, or description
- **View detailed requirement enhancements** for each Security Level
- **Export to CSV** for documentation and reporting
- **Summary dashboard** showing requirements breakdown by Security Level

## What's Included in Version 0.1

### Core Functionality

1. **Complete IEC 62443-3-3 Requirements Database**
   - All 7 Foundational Requirements (FR 1-7)
   - 62+ System Requirements across all FRs
   - Security Level mappings (SL 1-4) for each requirement
   - Requirement Enhancements (REs) for each SL

2. **Interactive Requirements Browser**
   - Expandable/collapsible FR and SR views
   - Detailed descriptions for each requirement
   - Visual indicators for required vs. optional requirements at each SL

3. **Security Level Filtering**
   - Filter requirements by target Security Level
   - Highlights which requirements apply to your selected SL
   - Useful when implementing controls for a specific security zone

4. **Search Functionality**
   - Full-text search across all requirements
   - Search by FR/SR ID, name, or description
   - Quick access to specific requirements

5. **Export Capability**
   - Export all requirements to CSV format
   - Filter exports by Security Level
   - Suitable for documentation, audits, and reports

6. **Summary Dashboard**
   - Overview of all FRs and SRs
   - Requirements breakdown by Security Level
   - Visual statistics and progress indicators

## Technology Stack

- **Frontend**: React 18 with Vite
- **Backend**: Node.js with Express
- **Data Format**: JSON
- **Styling**: CSS3 with responsive design

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd claudecode
```

### 2. Install Dependencies

Install dependencies for root, backend, and frontend:

```bash
npm run install:all
```

Or install individually:

```bash
# Root dependencies
npm install

# Backend dependencies
cd backend
npm install

# Frontend dependencies
cd ../frontend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the `backend` directory:

```bash
cd backend
cp .env.example .env
```

Edit `.env` if needed (default values work for local development):

```
PORT=5000
NODE_ENV=development
```

## Running the Application

### Development Mode

Run both frontend and backend concurrently:

```bash
npm run dev
```

This starts:
- Backend API on `http://localhost:5000`
- Frontend on `http://localhost:3000`

### Run Separately

**Backend only:**
```bash
npm run dev:backend
```

**Frontend only:**
```bash
npm run dev:frontend
```

## Usage Guide

### 1. Browse All Requirements

- Open the application at `http://localhost:3000`
- Click on any Foundational Requirement (FR) to expand it
- Click on any System Requirement (SR) to view details
- View Security Level mappings and enhancements for each SR

### 2. Filter by Security Level

Use the "Filter by Security Level" dropdown to:
- Select SL-1, SL-2, SL-3, or SL-4
- View only requirements applicable to that Security Level
- See which requirements are required vs. optional

**Example**: Select "SL-2" to see all requirements needed to achieve Security Level 2 protection.

### 3. Search Requirements

- Use the search bar to find specific requirements
- Search by keywords like "authentication", "audit", "backup"
- Search by IDs like "FR1", "SR1.1"
- Results update in real-time

### 4. Export to CSV

- Click "Export to CSV" button
- Export filtered by Security Level or all requirements
- Open in Excel, Google Sheets, or any CSV reader
- Use for documentation, gap analysis, or audit evidence

### 5. View Summary

- Click the "Summary" tab
- See total FRs and SRs
- View requirements breakdown by Security Level
- Understand the distribution of requirements across SLs

## API Endpoints

The backend provides the following REST API endpoints:

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/health` | GET | Health check |
| `/api/requirements` | GET | Get all requirements |
| `/api/requirements/fr/:frId` | GET | Get specific FR |
| `/api/requirements/sr/:srId` | GET | Get specific SR |
| `/api/requirements/by-sl/:sl` | GET | Filter by Security Level |
| `/api/search?q=query` | GET | Search requirements |
| `/api/summary` | GET | Get requirements summary |
| `/api/export/csv?sl=SL1` | GET | Export to CSV |

## Use Cases

### 1. Risk Assessment Integration

When conducting an IEC 62443-3-2 risk assessment:
1. Identify zones and conduits in your IACS
2. Determine target Security Levels for each zone
3. Use this tool to identify required technical controls for each SL
4. Document requirements in your security requirements specification

### 2. Gap Analysis

Compare current system capabilities against IEC 62443-3-3 requirements:
1. Filter by your target Security Level
2. Review each requirement and enhancement
3. Document which requirements are met vs. gaps
4. Export to CSV for gap analysis report

### 3. Implementation Planning

Plan security control implementation:
1. Browse all requirements for your target SL
2. Prioritize requirements based on risk
3. Map requirements to specific system components
4. Track implementation progress

### 4. Compliance Verification

Verify compliance with IEC 62443-3-3:
1. Review all applicable requirements
2. Document evidence for each requirement
3. Export requirements list for audit
4. Cross-reference with system documentation

## Project Structure

```
claudecode/
├── backend/
│   ├── data/
│   │   └── iec62443-3-3-requirements.json
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   ├── SecurityLevelFilter.jsx
│   │   │   ├── RequirementsList.jsx
│   │   │   ├── Summary.jsx
│   │   │   └── ExportButton.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── package.json
└── README.md
```

## Understanding IEC 62443-3-3

### Foundational Requirements (FRs)

1. **FR 1: Identification and authentication control (IAC)** - Ensures proper identification and authentication of users, devices, and software
2. **FR 2: Use control (UC)** - Enforces authorization and access control policies
3. **FR 3: System integrity (SI)** - Protects the integrity of the control system
4. **FR 4: Data confidentiality (DC)** - Ensures confidentiality of sensitive information
5. **FR 5: Restricted data flow (RDF)** - Segments the network and restricts data flows
6. **FR 6: Timely response to events (TRE)** - Ensures timely response to security events
7. **FR 7: Resource availability (RA)** - Protects system availability against DoS attacks

### Security Levels (SLs)

- **SL-1**: Protection against casual or coincidental violation
- **SL-2**: Protection against intentional violation using simple means with low resources, generic skills and low motivation
- **SL-3**: Protection against intentional violation using sophisticated means with moderate resources, IACS specific skills and moderate motivation
- **SL-4**: Protection against intentional violation using sophisticated means with extended resources, IACS specific skills and high motivation

## Future Enhancements (Post v0.1)

Potential features for future versions:
- PDF export functionality
- Zone/conduit management
- Risk assessment integration
- Requirements mapping to specific products/systems
- Multi-language support
- Offline mode
- User annotations and notes
- Custom requirement sets

## Contributing

This is version 0.1 of the IEC 62443-3-3 Requirements Helper. Feedback and contributions are welcome!

## License

MIT License

## Disclaimer

This tool is provided for informational purposes only. It is based on IEC 62443-3-3:2013. Users should refer to the official IEC 62443 standards for authoritative requirements and guidance. This tool does not replace professional cybersecurity consultation or formal compliance assessment.

## Support

For issues, questions, or feature requests, please open an issue in the repository.

---

**Version**: 0.1.0
**Last Updated**: 2025
**Standard Reference**: IEC 62443-3-3:2013
