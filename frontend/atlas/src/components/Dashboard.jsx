import React from "react";
import Gauge from "./Gauge";
import ProgressBar from "./ProgressBar";
import "../atlas.css";
import Navbar from "./Navbar";

function Dashboard() {
  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="header">A.T.L.A.S. Overview</div>

      {/* Status Section */}
      <div className="status-section">
        <div className="status-item">ALL SYSTEMS CHECK - Normal</div>
        <div className="status-item">LIFE SUPPORT - Normal</div>
        <div className="status-item">SURROUNDINGS - No threats detected</div>
        <div className="status-item status-item-navigation">NAVIGATION SYSTEM - New trajectory defined</div>
        <div className="status-item">THERMAL SYSTEM - Normal</div>
        <div className="status-item status-item-power">POWER SYSTEM - Battery level: 45%</div>
        <div className="status-item">THERMAL SYSTEM - Normal</div>
        <div className="status-item">COMMUNICATIONS - Normal</div>
      </div>

      {/* Metrics Section */}
      <div className="metrics-container">
        {/* First Row of Gauges */}
        <div className="gauge-row">
          <Gauge label="PPO2" value={2.69} unit="psia" />
          <Gauge label="Cabin Temp" value={2.41} unit="°C" />
          <Gauge label="Cabin Pressure" value={14.00} unit="psia" />
          <Gauge label="CO2" value={0.07} unit="mmHg" />
        </div>

        {/* Second Row of Gauges with Rocket in the Middle */}
        <div className="gauge-row-with-rocket">
          <div className="gauge-column">
            <Gauge label="Int. Temp" value={26.53} unit="°C" />
          </div>
          <div className="rocket-container">
            <img className="rocket-placeholder" src="../assets/spaceship.png" alt="Rocket" />
          </div>
          <div className="gauge-column">
            <Gauge label="Ext. Temp" value={-98.06} unit="°C" />
          </div>
        </div>
        <div className="gauge-row">
          <Gauge label="Humidity" value={0.02} unit="g/m³" />
          <Gauge label="Battery" value={45} unit="%" />
        </div>
      </div>

      {/* Connection Section */}
      <div className="connection-section">
        <div className="connection-title">Connections</div>
        <div>Manual Rigs - Connected</div>
        <div>Changelog - Connected</div>
        <div>Airlock - Connected</div>
        <div>Wing - Connected</div>
      </div>

      {/* Progress Bars - Stacked on the Right */}
      <div className="progress-section">
        <ProgressBar label="Inertial Velocity" value={7.68} max={10} unit="km/s" />
        <ProgressBar label="Altitude" value={390.0} max={1000} unit="km" />
        <ProgressBar label="Apogee" value={404.4} max={500} unit="km" />
        <ProgressBar label="Perigee" value={389.4} max={500} unit="km" />
        <ProgressBar label="Inclination" value={51.67} max={90} unit="°" />
        <ProgressBar label="Range to ISS" value={0.02} max={0.030} unit="km" />
      </div>

      {/* Navbar */}
      <Navbar />

      {/* Logo Section */}
      <div className="logo-section">
        <img className="logo-image" src="../assets/atlas_logo.png" alt="ATLAS Logo" />
      </div>
    </div>
  );
}

export default Dashboard;
