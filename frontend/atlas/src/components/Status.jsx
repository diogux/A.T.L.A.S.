import React, { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCheckCircle,
  faHeartbeat,
  faGlobe,
  faThermometerHalf,
  faBatteryHalf,
  faSatelliteDish,
  faAirFreshener
} from '@fortawesome/free-solid-svg-icons';
import SockJS from 'sockjs-client';
import { Stomp } from '@stomp/stompjs';

function Status() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const url = import.meta.env.VITE_API_URL; // Base API URL from environment variable
    const socket = new SockJS(`${url}/ws`);
    const stompClient = Stomp.over(socket);

    stompClient.connect({}, () => {
      stompClient.subscribe('/topic/alerts', (message) => {
        try {
          const newAlert = JSON.parse(message.body);
          console.log('New alert received:', newAlert);

          // Update alerts state
          setAlerts((prevAlerts) => {
            // Filter out resolved alerts if necessary
            const updatedAlerts = prevAlerts.filter(
              (alert) => alert.id !== newAlert.id || newAlert.priority !== 'FIXED'
            );

            // Add new alert to the list
            return [newAlert, ...updatedAlerts];
          });
        } catch (error) {
          console.error('Failed to process alert message:', error);
        }
      });
    });

    return () => {
      stompClient.disconnect();
    };
  }, []);

  // Default statuses for systems
  const defaultStatus = {
    // "ALL SYSTEMS CHECK": "Normal",
    "LIFE SUPPORT": "Normal",
    "SURROUNDINGS AND NAVIGATION": "No threats detected",
    "VENTILATION": "Clear",
    "THERMAL SYSTEM": "Normal",
    "COMMUNICATIONS": "Stable",
    "POWER SYSTEM": "Battery level: Normal",
  };

  // Map ship systems to icoUnknown Systemns
  const systemIcons = {
    // "ALL SYSTEMS CHECK": faCheckCircle,
    "LIFE SUPPORT": faHeartbeat,
    "SURROUNDINGS AND NAVIGATION": faGlobe,
    "VENTILATION": faAirFreshener,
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
          <span className="status-icon" style={{ color: '#9499C3' }}>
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
