import { useState, useEffect } from "react";
import Gauge from "../components/Gauge";
import ProgressBar from "../components/ProgressBar";
import "../atlas.css";
import Navbar from "../components/Navbar";
import Status from "../components/Status";
import spaceship from "../assets/astrogato.png";
import logo from "../assets/atlas_logo.png";
import { getLatestData } from "../api/latest-data-consumer";

function App() {
  const [sensorData, setSensorData] = useState(null);

  // Fetch sensor data on component mount and periodically
  useEffect(() => {
    const fetchData = async () => {
      const data = await getLatestData(1); // Replace with dynamic spaceship ID if needed
      if (data) {
        setSensorData(data);
        console.log(data);           //TIRAR ISSO DEPOIS
      }
    };

    fetchData();
    const intervalId = setInterval(fetchData, 2000); // Update every 2 seconds

    return () => clearInterval(intervalId); // Cleanup interval on unmount
  }, []);

  if (!sensorData) {
    return <div>Loading...</div>; // Handle loading state
  }

  return (
    <div className="app-container">
      <div className="dashboard-container">
        <div className="header">A.T.L.A.S. OVERVIEW</div>

        <Status/>

        <div className="metrics-container">
          <div className="gauge-row">
            {/* Dynamic values from API */}
            <Gauge label="Cabin Temp" value={sensorData.cabinTemperature} unit="°C" />
            <Gauge label="Cabin Pressure" value={sensorData.cabinPressure} unit="psia" />
            <Gauge label="CO2" maxValue={0.1} value={sensorData.co2Level} unit="mmHg" />
            <Gauge label="PPO2" maxValue={5} value={sensorData.ppo2Level} unit="psia" />
          </div>

          <div className="gauge-row-with-rocket">
            <div className="gauge-column">
              <Gauge label="Int. Temp" value={sensorData.intTemperature} unit="°C" />
            </div>
            <div className="gauge-column">
              <Gauge label="Ext. Temp" maxValue={5} value={sensorData.extTemperature} unit="°C" />
            </div>
            <div className="rocket-container">
              <img className="rocket-placeholder" src={spaceship} alt="Rocket" />
            </div>
            <div className="gauge-column">
              <Gauge label="Humidity" maxValue={100} value={sensorData.humidity} unit="%" />
            </div>
            <div className="gauge-column">
              <Gauge label="Battery" value={sensorData.battery} unit="%" />
            </div>
          </div>
        </div>

        <div className="progress-section">
          {/* Dynamic progress bars */}
          <ProgressBar label="Inertial Velocity" value={sensorData.velocity} max={10} unit="km/s" />
          <ProgressBar label="Altitude" value={sensorData.altitude} max={1000} unit="km" />
          <ProgressBar label="Apogee" value={sensorData.apogee} max={500} unit="km" />
          <ProgressBar label="Perigee" value={sensorData.perigee} max={500} unit="km" />
          <ProgressBar label="Inclination" value={sensorData.inclination} max={90} unit="°" />
          <ProgressBar label="Range to ISS" value={sensorData.range} max={0.03} unit="km" />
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
