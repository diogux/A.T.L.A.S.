import React, { useEffect, useState } from "react";
import "../atlas.css";
import Navbar from "../components/Navbar";
import Status from "../components/Status";
import logo from "../assets/atlas_logo.png";
import satellite from "../assets/satellite.png";
import { LineChart } from "@mui/x-charts/LineChart";
import { axisClasses } from "@mui/x-charts/ChartsAxis";
import { getMessages, getLatestMessage, getMessagesByMatchingSubstring, getMessagesBySenderName } from "../api/communication-consumer";
import { getAllAstronauts } from "../api/astronauts-consumer";

function App() {
  const [messages, setMessages] = useState([]);
  const [responseTimes, setResponseTimes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [astronauts, setAstronauts] = useState([]);
  const [selectedAstronaut, setSelectedAstronaut] = useState("None");
  const interval = 2000;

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
      setMessages((prevMessages) => {
        if (prevMessages.some((m) => m.id === message.id)) {
          return prevMessages;
        }
        return [...prevMessages, message].slice(-7);
      });
    }
  };

  const fetchAllMessages = async () => {
    try {
      const data = await getMessages(1);
      data.forEach((message) => {
        updateMessages(message);
      });
    } catch (error) {
      console.error("Error fetching all messages:", error);
    }
  };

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

  const fetchAstronauts = async () => {
    try {
      const data = await getAllAstronauts();
      setAstronauts(data);
    } catch (error) {
      console.error("Error fetching astronauts:", error);
    }
  };

  const fetchMessagesBySender = async (sender) => {
    console.log("Fetching messages by sender:", sender);
    try {
      const data = await getMessagesBySenderName(1, sender);
      console.log("Fetched messages:", data);
      setMessages(data);
    } catch (error) {
      console.error("Error fetching messages by sender:", error);
    }
  };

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

  const handleAstronautChange = async (e) => {
    const selected = e.target.value;
    setSelectedAstronaut(selected);
    if (selected === "None") {
      fetchAllMessages();
    } else {
      fetchMessagesBySender(selected);
    }
  };

  useEffect(() => {
    fetchAllMessages();
    fetchAstronauts();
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

          <div className="gauge-row-with-rocket">
            <div className="gauge-column"></div>
            <div className="rocket-container">
              <img className="satellite-image" src={satellite} alt="Satellite" />
            </div>
            <div className="gauge-column"></div>
          </div>
        </div>

        <div className="intercom-log-section">
          <div className="intercom-log-header">
            <input
              type="text"
              className="intercom-search"
              placeholder="Search for messages"
              value={searchTerm}
              onChange={handleSearchChange}
            />
            <select
              className="astronaut-dropdown"
              value={selectedAstronaut}
              onChange={handleAstronautChange}
            >
              <option value="None">All Astronauts</option>
              {astronauts.map((astronaut) => (
                <option key={astronaut.id} value={astronaut.name}>
                  {astronaut.name}
                </option>
              ))}
            </select>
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

        <Navbar />
        <div className="logo-section">
          <img className="logo-image" src={logo} alt="ATLAS Logo" />
        </div>
      </div>
    </div>
  );
}

export default App;
