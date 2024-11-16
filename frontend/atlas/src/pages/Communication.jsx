// App.js
import React from "react";
import "../atlas.css";
import Navbar from "../components/Navbar";
import Status from "../components/Status";
import logo from "../assets/atlas_logo.png";
import { faCheckCircle, faHeartbeat, faGlobe, faCompass, faThermometerHalf, faBatteryHalf, faSatelliteDish } from "@fortawesome/free-solid-svg-icons";
import satellite from "../assets/satellite.png";
import joao from "../assets/joaocuco.png"
import lua from "../assets/luadipa.png"
import juan from "../assets/juan.png"
import ana from "../assets/ana.png"
import Gauge from "../components/Gauge";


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

const astronauts = [
  { name: 'JOÃO CUCO', status: 'Normal', imgSrc: joao },
  { name: 'LUA DIPA', status: 'Normal', imgSrc: lua },
  { name: 'JUAN DIRECTION', status: 'Asleep', imgSrc: juan },
  { name: 'ANA CONDA', status: 'Injured', imgSrc: ana },
];

function App() {
  return (
    <div className="app-container">
      <div className="crew-container">
      <div className="header">A.T.L.A.S. COMMUNICATION</div>

      <Status statusItems={statusData} />
      <div className="metrics-container">
        <div className="gauge-row">
          <Gauge label="Body Temp" value={37.5} unit="°C" />
          <p>RESPONSE TIME</p>
          <Gauge label="Heart Rate" value={76} unit="BPM" />
        </div>

        <div className="gauge-row-with-rocket">
          <div className="gauge-column">
            <Gauge label="Respiratory Rate" value={16} unit="°C" />
          </div>
          <div className="rocket-container">
            <img className="satellite-image" src={satellite} alt="Rocket" />
          </div>
          <div className="gauge-column">
          <Gauge label="Blood Pressure" value={"100/70"} unit="mmHg" />
          </div>
        </div>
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
