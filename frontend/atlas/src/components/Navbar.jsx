// components/Navbar.js
import React from 'react';
import { Link } from 'react-router-dom';
import '../atlas.css';

function Navbar() {
  return (
    <nav className="navbar">
      <ul className="navbar-links">
        <li>
          <Link to="/Home">Overview</Link>
        </li>
        <li>
          <Link to="/Crew">Crew</Link>
        </li>
        <li>
          <Link to="/Communication">Communication</Link>
        </li>
        <li>
          <Link to="/Alerts">Alerts</Link>
        </li>
        <li>
          <Link to="/Reports">Reports</Link>
        </li>
        <li>
          <Link to="/Data">Data</Link>
        </li>
        <li>
          <Link to="/Testing">Testing</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
