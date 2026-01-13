import React from "react";
import { Menu, X, Home, CreditCard, PieChart, Settings } from "lucide-react";

const Header = ({ menuOpen, setMenuOpen, getCurrentDate }) => {
  return (
    <header className="app-header">
      <div className="header-content">
        <div className="header-left">
          <button
            className="hamburger-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <div>
            <h1 className="app-title">Finance Dashboard</h1>
            <p className="app-subtitle">{getCurrentDate()}</p>
          </div>
        </div>
        <nav className={`nav-menu ${menuOpen ? "nav-menu-open" : ""}`}>
          <a href="#" className="nav-link active">
            <Home size={18} />
            <span>Dashboard</span>
          </a>
          <a href="#" className="nav-link">
            <CreditCard size={18} />
            <span>Transactions</span>
          </a>
          <a href="#" className="nav-link">
            <PieChart size={18} />
            <span>Analytics</span>
          </a>
          <a href="#" className="nav-link">
            <Settings size={18} />
            <span>Settings</span>
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
