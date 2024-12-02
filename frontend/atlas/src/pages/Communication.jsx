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
  const [page, setPage] = useState(1); // Added page state for pagination
  const interval = 2000;

  // Utility function to handle response times
  const updateResponseTimes = (message) => {
    if (message.sender === null) {
      const responseTime = parseFloat(message.message);
      if (!isNaN(responseTime)) {
        setResponseTimes((prev) => [...prev, responseTime].slice(-6));
      }
    }
  };

  // Utility function to handle messages
  const updateMessages = (message) => {
    if (message.sender !== null) {
      setMessages((prev) => [...prev, message].slice(-6));
    }
  };

  // Fetch all messages and process
  const fetchAllMessages = async () => {
    try {
      const data = await getMessages(page);
      data.forEach((message) => {
        updateResponseTimes(message);
        updateMessages(message);
      });
    } catch (error) {
      console.error("Error fetching all messages:", error);
    }
  };

  // Fetch the latest message and process
  const fetchLatestMessage = async () => {
    try {
      const data = await getLatestMessage(1);
      if (data) {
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
        updateMessages(searchResults);
        setMessages(searchResults);
      } catch (error) {
        console.error("Error fetching messages by substring:", error);
      }
    }
  };

  // Load more messages for pagination
  const handleLoadMore = async () => {
    try {
      const olderMessages = await getMessages(page + 1);
      setMessages((prev) => [...prev, ...olderMessages]);
      setPage((prev) => prev + 1);
    } catch (error) {
      console.error("Error loading more messages:", error);
    }
  };

  useEffect(() => {
    if (!searchTerm) fetchAllMessages();

    const fetchAllInterval = setInterval(fetchAllMessages, interval * 10);
    const fetchLatestInterval = setInterval(fetchLatestMessage, interval);

    return () => {
      clearInterval(fetchAllInterval);
      clearInterval(fetchLatestInterval);
    };
  }, [interval, searchTerm]);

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
              .slice()
              .reverse()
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
          <button className="load-more-button" onClick={handleLoadMore}>
            Load More
          </button>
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
