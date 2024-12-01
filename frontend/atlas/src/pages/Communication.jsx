import React from "react";
import "../atlas.css";
import Navbar from "../components/Navbar";
import Status from "../components/Status";
import logo from "../assets/atlas_logo.png";
import satellite from "../assets/satellite.png";
import { LineChart } from '@mui/x-charts/LineChart';
import { axisClasses } from '@mui/x-charts/ChartsAxis';


function App() {

  const interval = 2000;
  // Placeholder log data
  const logs = [
    { time: "11:10", name: "João Cuco", message: "Good job, everyone! Also, need someone to help me fix the toilet :(" },
    { time: "11:05", name: "Lua Dipa", message: "Adjusting sensor sensitivity to account for radiation spike. System response looks stable." },
    { time: "11:01", name: "Mona Luísa", message: "Juan, please confirm fuel levels. We’re seeing a slight discrepancy in the readings." },
    { time: "10:18", name: "Lua Dipa", message: "Acknowledging temperature alert. I’ll monitor the external cooling systems closely and advise on necessary adjustments." },
    { time: "10:12", name: "Ana Conda", message: "Running diagnostics on the navigation system. I’ll confirm if the recalibration fixed the drift issue shortly." },
  ];

  return (
    <div className="app-container">
      <div className="crew-container">
        <div className="header">A.T.L.A.S. COMMUNICATION</div>

        <Status />

        {/* Main Content */}
        <div className="comms-container">
          <div className="graph-row">

            {/* Placeholder for the graph */}
            <div className="response-time-graph">

              <div style={{ textAlign: 'center' }}>
            <h2>Response Time</h2>

                <LineChart
                  sx={() => ({
                    [`.${axisClasses.root}`]: {
                      [`.${axisClasses.tick}, .${axisClasses.line}`]: {
                        stroke: '#ffffff',
                        strokeWidth: 3,
                      },
                      [`.${axisClasses.tickLabel}`]: {
                        fill: '#ffffff',
                      },
                    },
                  })}
                  xAxis={[{ data: [0, interval, interval*2, interval*3, interval*4, interval*5] }]}
                  series={[
                    {
                      // Change daata to the actual response time data
                      data: [2, 5.5, 2, 8.5, 1.5, 5],
                    },
                  ]}
                  width={600}
                  height={280}
                  grid={{ vertical: true, horizontal: true }}
                />
              </div>

            </div>
          </div>

          <div className="gauge-row-with-rocket">
            <div className="gauge-column">
              {/* Empty column for layout symmetry */}
            </div>
            <div className="rocket-container">
              <img className="satellite-image" src={satellite} alt="Satellite" />
            </div>
            <div className="gauge-column">
              {/* Empty column for layout symmetry */}
            </div>
          </div>
        </div>

        {/* Intercom Log Section */}
        <div className="intercom-log-section">
          <div className="intercom-log-header">
            <input
              type="text"
              className="intercom-search"
              placeholder="Search for messages"
            />
          </div>
          <div className="intercom-log">
            {logs.map((log, index) => (
              <div key={index} className="intercom-log-item">
                <p>
                  <span className="log-time">[{log.time}]</span>
                  <span className="log-name">{log.name}:</span>
                  <span className="log-message">“{log.message}”</span>
                </p>
              </div>
            ))}
          </div>
          <button className="load-more-button">Load More</button>
        </div>

        {/* Navbar and Logo */}
        <Navbar />
        <div className="logo-section">
          <img className="logo-image" src={logo} alt="ATLAS Logo" />
        </div>
      </div>
    </div>
  );
}

export default App;
