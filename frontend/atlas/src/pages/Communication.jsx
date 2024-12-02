import React, { useEffect, useState } from "react";
import "../atlas.css";
import Navbar from "../components/Navbar";
import Status from "../components/Status";
import logo from "../assets/atlas_logo.png";
import satellite from "../assets/satellite.png";
import { LineChart } from "@mui/x-charts/LineChart";
import { axisClasses } from "@mui/x-charts/ChartsAxis";
import { getMessages, getLatestMessage } from "../api/communication-consumer";

function App() {
  const [messages, setMessages] = useState([]); // To store all messages  
  const [responseTimes, setResponseTimes] = useState([]); // To store response time data
  const interval = 2000; // Update interval (ms)

  useEffect(() => {

    const fetchAllMessages = async () => {
      const data = await getMessages(1);
      console.log("All messages:", data);
      // if data is not empty and sender is not null
      if (data.length > 0) {
        // For each message, if sender is null, it is a response time
        for (let i = 0; i < data.length; i++) {
          if (data[i].sender === null) {
            const responseTime = parseFloat(data[i].message);
            console.log("Response Time:", responseTime);

            if (!isNaN(responseTime)) {
              setResponseTimes((prev) => {
                const newTimes = [...prev, responseTime];
                return newTimes.slice(-6); // Keep only the last 6 values
              });
            } else {
              console.warn("Invalid response time:", responseTime);
            }
          } else {
            // If sender is not null, it is a message, add it to the messages array
            setMessages((prev) => {
              const newMessages = [...prev, data[i]];
              console.log("New messages:", newMessages);
              return newMessages.slice(-6); // Keep only the last 6 values
            });
          }
        }
      }

    };

    // Used to fetch the periodic spaceship messages for the graph
    const fetchLatestMessage = async () => {
      console.log("Fetching latest message...");
      const data = await getLatestMessage(1);
      console.log("Latest message:", data);
      if (!data) {
        console.warn("No new message found.");
        return;
      }
      if (data.sender === null) {
        const responseTime = parseFloat(data.message);
        console.log("Response Time:", responseTime);

        if (!isNaN(responseTime)) {
          setResponseTimes((prev) => {
            const newTimes = [...prev, responseTime];
            return newTimes.slice(-6); // Keep only the last 6 values
          });
        } else {
          console.warn("Invalid response time:", responseTime);
        }
      }
    };

    const fetchAllInterval = setInterval(fetchAllMessages, interval * 10); // Fetch all messages every 10 cycles
    const fetchLatestInterval = setInterval(fetchLatestMessage, interval); // Fetch the latest message every cycle
  
    // Cleanup intervals on unmount
    return () => {
      clearInterval(fetchAllInterval);
      clearInterval(fetchLatestInterval);
    };
  }, [interval]);

  return (
    <div className="app-container">
      <div className="crew-container">
        <div className="header">A.T.L.A.S. COMMUNICATION</div>

        <Status />

        {/* Main Content */}
        <div className="comms-container">
          <div className="graph-row">
            <div className="response-time-graph">
              <div style={{ textAlign: "center" }}>
                <h2>Response Time</h2>
                <LineChart
                  sx={() => ({
                    [`.${axisClasses.root}`]: {
                      [`.${axisClasses.tick}, .${axisClasses.line}`]: {
                        stroke: "#ffffff",
                        strokeWidth: 3,
                      },
                      [`.${axisClasses.tickLabel}`]: {
                        fill: "#ffffff",
                      },
                    },
                  })}
                  xAxis={[{ data: responseTimes.length ? responseTimes.map((_, index) => index * interval / 1000) : [0] }]}
                  series={[
                    {
                      data: responseTimes.length ? responseTimes : [0], // Fallback to [0]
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
            <div className="gauge-column">{/* Empty column for layout symmetry */}</div>
            <div className="rocket-container">
              <img className="satellite-image" src={satellite} alt="Satellite" />
            </div>
            <div className="gauge-column">{/* Empty column for layout symmetry */}</div>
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
            {messages
              .slice()
              .reverse()
              .map((message, index) => (
              <div key={index} className="intercom-log-item">
                <p>
                  <span className="log-time">[{message.timestamp}]</span>
                  <span className="log-name">{message.sender.name}:</span>
                  <span className="log-message">“{message.message}”</span>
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
