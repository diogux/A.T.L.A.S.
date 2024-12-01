import React, { useContext } from "react";

const AlertExpanded = ({ alert }) => {
  const getSeverityClass = (severity) => {
    switch (severity) {
      case "HIGH":
        return "alert-high";
      case "MEDIUM":
        return "alert-medium";
      case "LOW":
        return "alert-low";
      default:
        return "";
    }
  };


  const getTitle = (shipSystem) => {
    switch (shipSystem) {
        case "LIFE_SUPPORT":
            return "Life Support";
        case "SURROUNDINGS":
            return "Surroundings";
        case "NAVIGATION_SYSTEM":
            return "Navigation System";
        case "THERMAL_SYSTEM":
            return "Thermal System";
        case "POWER_SYSTEM":
            return "Power System";
        case "COMMUNICATIONS":
            return "Communications";
        default:
            return "";
    }
  };


return (
  <div className={`expanded-alert ${getSeverityClass(alert.priority)}`}>
  <h3>{getTitle(alert.shipSystem)}</h3>
  <p>
    <strong>Status:</strong> {alert.status}
  </p>
  <p>
    <strong>Date:</strong> {new Date(alert.timestamp).toLocaleString()}
  </p>
  <p>
    <strong>Priority:</strong>{" "}
    <span className={`priority-${alert.priority.toLowerCase()}`}>
      {alert.priority}
    </span>
  </p>
  <p>
    <strong>Cause:</strong> {alert.cause}
  </p>
</div>

  );
};

export default AlertExpanded;

