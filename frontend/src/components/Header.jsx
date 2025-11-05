import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <h1>IEC 62443-3-3 Requirements Helper</h1>
          <p className="subtitle">
            Technical requirements for IEC 62443-3-2 risk assessments
          </p>
        </div>
        <div className="version-badge">v0.1</div>
      </div>
    </header>
  );
}

export default Header;
