import React, { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faCheckCircle,
    faHeartbeat,
    faGlobe,
    faCompass,
    faThermometerHalf,
    faBatteryHalf,
    faSatelliteDish
} from '@fortawesome/free-solid-svg-icons';
import { getAlerts } from "../api/alerts-consumer"; // Assuming you have an API to fetch alerts

function Status() {
  const [alerts, setAlerts] = useState([]);

  // Fetch alerts within the component
  useEffect(() => {
    const fetchAlerts = async () => {
      const spaceshipId = 1; // Replace with actual spaceship ID if needed
      const fetchedAlerts = await getAlerts(spaceshipId);
      setAlerts(fetchedAlerts || []);
    };

    fetchAlerts();
    const intervalId = setInterval(fetchAlerts, 10000); // Refresh every 10 seconds

    return () => clearInterval(intervalId); // Cleanup interval on unmount
  }, []);

  // Default statuses for systems
  const defaultStatus = {
    "ALL SYSTEMS CHECK": "Normal",
    "LIFE SUPPORT": "Normal",
    "SURROUNDINGS": "No threats detected",
    "NAVIGATION SYSTEM": "Trajectory: Normal",
    "THERMAL SYSTEM": "Normal",
    "POWER SYSTEM": "Battery level: Normal",
    "COMMUNICATIONS": "Normal",
  };

  // Map ship systems to icons
  const systemIcons = {
    "ALL SYSTEMS CHECK": faCheckCircle,
    "LIFE SUPPORT": faHeartbeat,
    "SURROUNDINGS": faGlobe,
    "NAVIGATION SYSTEM": faCompass,
    "THERMAL SYSTEM": faThermometerHalf,
    "POWER SYSTEM": faBatteryHalf,
    "COMMUNICATIONS": faSatelliteDish,
  };

  // Update statuses based on alerts
  const systemStatuses = { ...defaultStatus };
  const systemColors = {}; // Store color for each system

  alerts.forEach(alert => {
    const system = alert.shipSystem.replace("_", " ").toUpperCase();
    if (alert.priority === "HIGH") {
      systemStatuses[system] = "Critical Issue";
      systemColors[system] = "rgb(217, 35, 35)"; // High-priority alerts in red
    } else if (alert.priority === "MEDIUM") {
      systemStatuses[system] = "Warning";
      systemColors[system] = "#ffa500"; // Medium-priority alerts in orange
    } else if (alert.priority === "LOW") {
      systemStatuses[system] = "Needs attention";
      systemColors[system] = "#d8ba32"; // Low-priority alerts in yellow
    } else if (alert.priority === "FIXED") {
      systemStatuses[system] = "Resolved";
      systemColors[system] = "#40C110"; // Fixed alerts in green
    }
  });

  // Generate the status items dynamically
  const statusItems = Object.keys(defaultStatus).map((system) => ({
    title: system,
    status: systemStatuses[system],
    icon: systemIcons[system],
    color: systemColors[system] || "#40C110", // Default to green for normal status
  }));

  return (
    <div className="status-section">
      {statusItems.map((item, index) => (
        <div
          key={index}
          className="status-item"
        >
          <span className="status-icon" style={{ color: item.color }}>
            <FontAwesomeIcon icon={item.icon} />
          </span>
          <strong style={{ color: item.color }}>{item.title}</strong><br />
          <span>{item.status}</span>
        </div>
      ))}
    </div>
  );
}

export default Status;
