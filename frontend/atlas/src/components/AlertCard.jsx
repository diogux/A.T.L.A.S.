const AlertCard = ({ alert }) => {
  const getSeverityClass = (severity) => {
    switch (severity) {
      case "high":
        return "alert-high";
      case "medium":
        return "alert-medium";
      case "low":
        return "alert-low";
      default:
        return "";
    }
  };

return (
    <div className={`alert-card ${getSeverityClass(alert.severity)}`}>
      <div className="alert-title">
      <h3>{alert.type}</h3>
      <p>{alert.status}</p>
      </div>
      <p>
     {alert.date}
      </p>
 
      <p>
        <strong>Cause:</strong> {alert.cause}
      </p>
      <button className="expand-btn">EXPAND</button>
    </div>
  );
};

export default AlertCard;
