import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTachometerAlt, faUserAstronaut, faSatellite, faBell, faFileAlt, faDatabase } from '@fortawesome/free-solid-svg-icons';
import '../atlas.css';

function Navbar() {
  const location = useLocation(); // Get current path

  return (
    <nav className="navbar">
      <ul className="navbar-links">
        <li className={location.pathname === "/Home" ? "active" : ""}>
          <Link to="/Home">
            <FontAwesomeIcon icon={faTachometerAlt} className="nav-icon" /><br/> OVERVIEW
          </Link>
        </li>
        <li className={location.pathname === "/Crew" ? "active" : ""}>
          <Link to="/Crew">
            <FontAwesomeIcon icon={faUserAstronaut} className="nav-icon" /><br/> CREW
          </Link>
        </li>
        <li className={location.pathname === "/Communication" ? "active" : ""}>
          <Link to="/Communication">
            <FontAwesomeIcon icon={faSatellite} className="nav-icon" /><br/> COMMS
          </Link>
        </li>
        <li className={location.pathname === "/Alerts" ? "active" : ""}>
          <Link to="/Alerts">
            <FontAwesomeIcon icon={faBell} className="nav-icon" /><br/> ALERTS
          </Link>
        </li>
        <li className={location.pathname === "/Reports" ? "active" : ""}>
          <Link to="/Reports">
            <FontAwesomeIcon icon={faFileAlt} className="nav-icon" /><br/> REPORTS
          </Link>
        </li>
        <li className={location.pathname === "/Data" ? "active" : ""}>
          <Link to="/Data">
            <FontAwesomeIcon icon={faDatabase} className="nav-icon" /><br/> DATA
          </Link>
        </li>
        <li>
          <Link to="/Testing">Testing</Link>
        </li>
        <li>
          <Link to="/Testing">Testing</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
