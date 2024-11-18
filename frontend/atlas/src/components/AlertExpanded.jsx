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
            <div
            className={`expanded-alert ${getSeverityClass(
              alert.priority
            )}`}
          >
            <h3>{getTitle(alert.shipSystem)}</h3>
            <p>Status: {alert.status}</p>
            <p>Date: {alert.timestamp}</p>
            <p>Status: {alert.status}</p>
            <p>Cause: {alert.cause}</p>
          </div>
  );
};

export default AlertExpanded;

