import Navbar from "../components/Navbar";
import Status from "../components/Status";
import logo from "../assets/atlas_logo.png";
import AlertCard from "../components/AlertCard";
import { useState, useEffect} from "react";
import { getAlerts } from "../api/alerts-consumer";
import AlertExpanded from "../components/AlertExpanded";

import {
  faCheckCircle,
  faHeartbeat,
  faGlobe,
  faCompass,
  faThermometerHalf,
  faBatteryHalf,
  faSatelliteDish,
} from "@fortawesome/free-solid-svg-icons";
// Temporary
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



const getSeverityClass = (severity) => {
  switch (severity) {
    case "HIGH":
      return "alert-high";
    case "MEDIUm":
      return "alert-medium";
    case "LOW":
      return "alert-low";
    default:
      return "";
  }
};


function App() {
  const [expandedAlert, setExpandedAlert] = useState(null);
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const fetchAlerts = async (id) => {
      const spaceshipId = 1; // Needs to be replaced with actual spaceship ID
      const fetchedAlerts = await getAlerts(spaceshipId);
      setAlerts(fetchedAlerts || []);
    };

    fetchAlerts();
  }, []);

  const handleExpandAlert = (alert) => {
    setExpandedAlert(alert);
  };

  return (
    <div className="app-container">
      <div className="alert-container">
        <div className="header">A.T.L.A.S. ALERTS</div>

        <Status statusItems={statusData} />


        {alerts.length === 0 && 
        
        <div className="alerts-container"style={{ fontSize: "80px" }}>
          No alerts to display yet...
        </div>

        }

        {alerts.length > 0 && (
        <div className="alerts-container">
          {alerts.map((alert, index) => (
            <AlertCard key={index} alert={alert} onExpand={handleExpandAlert} />
          ))}
        </div>
        )}


        {expandedAlert && (
          <AlertExpanded alert={expandedAlert} />
        )}

        <Navbar />
        <div className="logo-section">
          <img className="logo-image" src={logo} alt="ATLAS Logo" />
        </div>
      </div>
    </div>
  );
}

export default App;
