import { AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import Status from "../components/Status";
import logo from "../assets/atlas_logo.png";
import AlertCard from "../components/AlertCard";
import { useState, useEffect } from "react";
import { getAlerts } from "../api/alerts-consumer";
import AlertExpanded from "../components/AlertExpanded";

function App() {
  const [expandedAlert, setExpandedAlert] = useState(null);
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const fetchAlerts = async () => {
      const spaceshipId = 1; // Replace with dynamic spaceship ID if needed
      const fetchedAlerts = await getAlerts(spaceshipId);
      setAlerts(fetchedAlerts || []);
    };

    fetchAlerts();
  }, []);

  const handleExpandAlert = (alert) => {
    setExpandedAlert(alert);
  };

  const handleCloseAlert = () => {
    setExpandedAlert(null); // Close the expanded alert
  };

  return (
    <div className="app-container">
      <div className="alert-container">
        <div className="header">A.T.L.A.S. ALERTS</div>
        <Status alerts={alerts} />

        {alerts.length === 0 && (
          <div className="metrics-container">
            <p>No alerts to display yet...</p>
          </div>
        )}

        {alerts.length > 0 && (
          <div className="alerts-container">
            {alerts
              .slice(-5) // Get the last 5 alerts
              .map((alert, index) => (
                <AlertCard
                  key={index}
                  alert={alert}
                  onExpand={handleExpandAlert}
                />
              ))}
          </div>
        )}

        <AnimatePresence>
          {expandedAlert && (
            <AlertExpanded alert={expandedAlert} onClose={handleCloseAlert} />
          )}
        </AnimatePresence>

        <Navbar />
        <div className="logo-section">
          <img className="logo-image" src={logo} alt="ATLAS Logo" />
        </div>
      </div>
    </div>
  );
}

export default App;
