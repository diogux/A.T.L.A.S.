import React, { useEffect, useState } from "react";
import "../atlas.css";
import Navbar from "../components/Navbar";
import Status from "../components/Status";
import logo from "../assets/atlas_logo.png";
import satellite from "../assets/satellite.png";
import { LineChart } from "@mui/x-charts/LineChart";
import { axisClasses } from "@mui/x-charts/ChartsAxis";
import { getMessages, getLatestMessage, getMessagesByMatchingSubstring } from "../api/communication-consumer";

function App() {
  const [messages, setMessages] = useState([]);
  const [responseTimes, setResponseTimes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const interval = 2000;

  // Utility function to handle response times
  const updateResponseTimes = (message) => {
    if (message.sender === null) {
      const responseTime = parseFloat(message.message);
      if (!isNaN(responseTime)) {
        setResponseTimes((prev) => [...prev, responseTime].slice(-10));
      }
    }
  };

  const updateMessages = (message) => {
    if (message.sender !== null) {
      // Only update messages state if the message is not already in the list
      setMessages((prevMessages) => {
        // Check if the message already exists in the previous state
        if (prevMessages.some((m) => m.id === message.id)) {
          return prevMessages; // If the message exists, return the same state
        }
        // Otherwise, add the new message and slice to the latest 7 messages
        return [...prevMessages, message].slice(-7);
      });
    }
  };
  
  const fetchAllMessages = async () => {
    try {
      const data = await getMessages(1);
      data.forEach((message) => {
        updateMessages(message); // Update state with unique messages only
      });
    } catch (error) {
      console.error("Error fetching all messages:", error);
    }
  };

  // Fetch the latest message and process
  const fetchSpaceshipMessage = async () => {
    try {
      const data = await getLatestMessage(1);
      if (data.sender === null) {
        updateResponseTimes(data);
      } 
    } catch (error) {
      console.error("Error fetching the latest message:", error);
    }
  };

  // Handle search input changes
  const handleSearchChange = async (e) => {
    const substring = e.target.value;
    setSearchTerm(substring);
    if (!substring) {
      fetchAllMessages();
    } else {
      try {
        const searchResults = await getMessagesByMatchingSubstring(1, substring);
        setMessages(searchResults);

      } catch (error) {
        console.error("Error fetching messages by substring:", error);
      }
    }
  };

  useEffect(() => {
    fetchAllMessages();
    const fetchAllInterval = setInterval(fetchAllMessages, interval * 10);
    return () => clearInterval(fetchAllInterval);
  }, []);

  useEffect(() => {
    const fetchLatestInterval = setInterval(fetchSpaceshipMessage, interval);
    return () => clearInterval(fetchLatestInterval);
  }, []);

  return (
    <div className="app-container">
      <div className="crew-container">
        <div className="header">A.T.L.A.S. COMMUNICATION</div>

        <Status />

        <div className="comms-container">
          {/* Response Time Graph */}
          <div className="graph-row">
            <div className="response-time-graph">
              <h2 style={{ textAlign: "center" }}>Response Time</h2>
              <LineChart
                sx={() => ({
                  [`.${axisClasses.root}`]: {
                    [`.${axisClasses.tick}, .${axisClasses.line}`]: { stroke: "#ffffff", strokeWidth: 3 },
                    [`.${axisClasses.tickLabel}`]: { fill: "#ffffff" },
                  },
                })}
                xAxis={[
                  {
                    data: responseTimes.map((_, index) => (index * interval) / 1000),
                  },
                ]}
                series={[{ data: responseTimes }]}
                width={600}
                height={280}
                grid={{ vertical: true, horizontal: true }}
              />
            </div>
          </div>

          {/* Satellite Image */}
          <div className="gauge-row-with-rocket">
            <div className="gauge-column"></div>
            <div className="rocket-container">
              <img className="satellite-image" src={satellite} alt="Satellite" />
            </div>
            <div className="gauge-column"></div>
          </div>
        </div>

        {/* Intercom Log Section */}
        <div className="intercom-log-section">
          <div className="intercom-log-header">
            <input
              type="text"
              className="intercom-search"
              placeholder="Search for messages"
              value={searchTerm}
              onChange={handleSearchChange}
            />
          </div>
          <div className="intercom-log">
            {messages
              .filter((message) => message.sender !== null)
              .slice()
              .map((message, index) => (
                <div key={index} className="intercom-log-item">
                  <p>
                    <span className="log-time">[{message?.timestamp || "Unknown Time"}]</span>
                    <span className="log-name">{message?.sender?.name || "Unknown Sender"}:</span>
                    <span className="log-message">“{message?.message || "No Message"}”</span>
                  </p>
                </div>
              ))}
          </div>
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