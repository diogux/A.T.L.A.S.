import { AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import Status from "../components/Status";
import logo from "../assets/atlas_logo.png";
import AlertCard from "../components/AlertCard";
import AlertExpanded from "../components/AlertExpanded";
import { useState, useEffect } from "react";
import { Stomp } from "@stomp/stompjs";
import SockJS from "sockjs-client";

function App() {

  let last= {
    "priority": "LOW",
    "status": "NOT FIXED",
    "shipSystem": "LIFE_SUPPORT",
    "cause": "Test alert",
    "timestamp": "2024-12-04T12:30:00",
    "resolved": false
}

  const [expandedAlert, setExpandedAlert] = useState(null);
  const [alerts, setAlerts] = useState(() => {
    const savedData = localStorage.getItem('alerts');
    return savedData ? JSON.parse(savedData) : last;
  });

  useEffect(() => {
    const url = import.meta.env.VITE_API_URL; // Base API URL from environment variable
    const socket = new SockJS(`${url}/ws`);
    const stompClient = Stomp.over(socket);

    stompClient.connect({}, () => {
      stompClient.subscribe("/topic/alerts", (message) => {
        try {
          const alert = JSON.parse(message.body);
  
          if (alert) {
            localStorage.setItem('alerts', JSON.stringify(alert));
            setAlerts(alert);
          }
          } catch (error) {
            console.error("Failed to process alerts:", error);
          }
        });
      });
    });

    if (!alerts) {
      return <div>No alerts to display.</div>;
    }

    if (alerts){
      console.log(alerts);
    }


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
            {alerts.map((alert, index) => (
              <AlertCard key={index} alert={alert} onExpand={handleExpandAlert} />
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
