// App.js
import React from "react";
import styled from "styled-components";
import Gauge from "../components/Gauge";
import ProgressBar from "../components/ProgressBar";
import "../atlas.css";
import Navbar from "../components/Navbar";
import Status from "../components/Status";
import spaceship from "../assets/astrogato.png";
import logo from "../assets/atlas_logo.png";
import { faCheckCircle, faHeartbeat, faGlobe, faCompass, faThermometerHalf, faBatteryHalf, faSatelliteDish } from "@fortawesome/free-solid-svg-icons";

//ver se consigo pôr a shadow na spaceship

// esta info terá de ser fetched pela API
const statusData = [
  { title: "ALL SYSTEMS CHECK", status: "Normal", icon: faCheckCircle },
  { title: "LIFE SUPPORT", status: "Normal", icon: faHeartbeat },
  { title: "SURROUNDINGS", status: "No threats detected", icon: faGlobe },
  { title: "NAVIGATION SYSTEM", status: "New trajectory defined", icon: faCompass, className: "status-item-navigation" },
  { title: "THERMAL SYSTEM", status: "Normal", icon: faThermometerHalf },
  { title: "POWER SYSTEM", status: "Battery level: 45%", icon: faBatteryHalf, className: "status-item-power" },
  { title: "COMMUNICATIONS", status: "Normal", icon: faSatelliteDish }
];

function App() {
  return (
    <div className="app-container">
      <div className="dashboard-container">
      <div className="header">A.T.L.A.S. OVERVIEW</div>

      <Status statusItems={statusData} />

      <div className="metrics-container">
        <div className="gauge-row">
          <Gauge label="PPO2" maxValue={5} value={2.69} unit="psia" />
          <Gauge label="Cabin Temp" value={24.1} unit="°C" />
          <Gauge label="Cabin Pressure" value={14.01} unit="psia" />
          <Gauge label="CO2" maxValue={0.1} value={0.07} unit="mmHg" />
        </div>

        <div className="gauge-row-with-rocket">
          <div className="gauge-column">
            <Gauge label="Int. Temp" value={36.53} unit="°C" />
          </div>
          <div className="gauge-column">
          <Gauge label="Ext. Temp" maxValue={5} value={-98.06} unit="°C" />
          </div>
          <div className="rocket-container">
            <img className="rocket-placeholder" src={spaceship} alt="Rocket" />
          </div>
          <div className="gauge-column">
          <Gauge label="Humidity" maxValue={0.05} value={0.02} unit="g/m³" />
          </div>
          <div className="gauge-column">
          <Gauge label="Battery" value={56} unit="%" />
          </div>
        </div>
      </div>

      <div className="progress-section">
        <ProgressBar label="Inertial Velocity" value={7.68} max={10} unit="km/s" />
        <ProgressBar label="Altitude" value={390.0} max={1000} unit="km" />
        <ProgressBar label="Apogee" value={404.4} max={500} unit="km" />
        <ProgressBar label="Perigee" value={389.4} max={500} unit="km" />
        <ProgressBar label="Inclination" value={51.67} max={90} unit="°" />
        <ProgressBar label="Range to ISS" value={0.02} max={0.030} unit="km" />
      </div>
      <Navbar />
      <div className="logo-section">
        <img className="logo-image" src={logo} alt="ATLAS Logo" />
      </div>
      </div>
    </div>
  );
}

export default App;
