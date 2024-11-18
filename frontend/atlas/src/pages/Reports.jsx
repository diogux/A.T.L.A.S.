import Navbar from "../components/Navbar";
import Status from "../components/Status";
import logo from "../assets/atlas_logo.png";
import { useState, useEffect } from "react";
import { getReport } from "../api/report-consumer";

import {
  faCheckCircle,
  faHeartbeat,
  faGlobe,
  faCompass,
  faThermometerHalf,
  faBatteryHalf,
  faSatelliteDish,
} from "@fortawesome/free-solid-svg-icons";

const statusData = [
  { title: "ALL SYSTEMS CHECK", status: "Normal", icon: faCheckCircle },
  { title: "LIFE SUPPORT", status: "Normal", icon: faHeartbeat },
  { title: "SURROUNDINGS", status: "No threats detected", icon: faGlobe },
  {
    title: "NAVIGATION SYSTEM",
    status: "New trajectory defined",
    icon: faCompass,
    className: "status-item-navigation",
  },
  { title: "THERMAL SYSTEM", status: "Normal", icon: faThermometerHalf },
  {
    title: "POWER SYSTEM",
    status: "Battery level: 45%",
    icon: faBatteryHalf,
    className: "status-item-power",
  },
  { title: "COMMUNICATIONS", status: "Normal", icon: faSatelliteDish },
];

function App() {
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [reports, setReports] = useState([]);
  const [averages, setAverages] = useState(null);

  const handleApiCall = () => {
    console.log("Start Time:", startTime);
    console.log("End Time:", endTime);

    getReport(1, startTime, endTime).then((data) => {
      console.log(data);
      setReports(data || []);
      calculateAverages(data || []);
    });
  };

  const calculateAverages = (reports) => {
    if (reports.length === 0) {
      setAverages(null);
      return;
    }

    const totals = reports.reduce(
      (acc, report) => {
        acc.cabinTemperature += report.cabinTemperature || 0;
        acc.cabinPressure += report.cabinPressure || 0;
        acc.co2Level += report.co2Level || 0;
        acc.velocity += report.velocity || 0;
        acc.altitude += report.altitude || 0;
        return acc;
      },
      { cabinTemperature: 0, cabinPressure: 0, co2Level: 0, velocity: 0, altitude: 0 }
    );

    const count = reports.length;
    setAverages({
      cabinTemperature: (totals.cabinTemperature / count).toFixed(2),
      cabinPressure: (totals.cabinPressure / count).toFixed(2),
      co2Level: (totals.co2Level / count).toFixed(2),
      velocity: (totals.velocity / count).toFixed(2),
      altitude: (totals.altitude / count).toFixed(2),
      count,
    });
  };

  return (
    <div className="app-container">
      <div className="alert-container">
        <div className="header">A.T.L.A.S. REPORTS</div>

        <Status statusItems={statusData} />

        <div className="reports-container" style={{ fontSize: "20px" }}>
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <input
              type="text"
              placeholder="Start Time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              style={{
                padding: "10px",
                border: "1px solid #ccc",
                borderRadius: "4px",
                flex: 1,
              }}
            />
            <input
              type="text"
              placeholder="End Time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              style={{
                padding: "10px",
                border: "1px solid #ccc",
                borderRadius: "4px",
                flex: 1,
              }}
            />
            <button
              onClick={handleApiCall}
              style={{
                padding: "10px 20px",
                backgroundColor: "#007bff",
                color: "#fff",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",

                backgroundColor: "#14172b"
              }}
            >
              Create Reports
            </button>
          </div>

          {averages && (
            <div className="averages-container" >
              <p>Number of Sensor Datas: {averages.count}</p> 
              <p>Average Cabin Temperature: {averages.cabinTemperature} °C</p>
              <p>Average Cabin Pressure: {averages.cabinPressure} Pa</p>
              <p>Average CO2 Level: {averages.co2Level} ppm</p>
              <p>Average Velocity: {averages.velocity} m/s</p>
              <p>Average Altitude: {averages.altitude} m</p>
            </div>
          )}

          {!averages && reports.length === 0 && (
            <div className="reports-container" style={{ fontSize: "60px" }}>
              Search for a timeframe...
            </div>
          )}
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

