// components/Gauge.js
import React from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

function Gauge({ label, value, unit }) {
  return (
    <div style={{ textAlign: "center", padding: "10px" }}>
      <div style={{ width: "80px", margin: "auto" }}>
        <CircularProgressbar
          value={value}
          maxValue={100} // Adjust based on metric scale
          text={`${value}`}
          styles={buildStyles({
            textColor: "#fff",
            pathColor: value > 50 ? "#3e98c7" : "#FFA500",
            trailColor: "#d6d6d6",
          })}
        />
      </div>
      <div style={{ fontSize: "0.9rem", color: "#C4C4C4" }}>
        {label} <br />
        <span style={{ fontSize: "1.1rem", color: "#fff" }}>{value} {unit}</span>
      </div>
    </div>
  );
}

export default Gauge;
