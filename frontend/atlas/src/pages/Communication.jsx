import React, { useEffect, useState } from "react";
import "../atlas.css";
import Navbar from "../components/Navbar";
import Status from "../components/Status";
import logo from "../assets/atlas_logo.png";
import satellite from "../assets/satellite.png";
import { LineChart } from "@mui/x-charts/LineChart";
import { axisClasses } from "@mui/x-charts/ChartsAxis";
import {
  getMessages,
  getLatestMessage,
  getMessagesByMatchingSubstring,
  getMessagesBySenderName,
  getMessagesByMatchingSubstringAndSender,
} from "../api/communication-consumer";
import { getAllAstronauts } from "../api/astronauts-consumer";
// Websocket imports
import { Stomp } from "@stomp/stompjs";
import SockJS from "sockjs-client";


function App() {
  const [messages, setMessages] = useState([]);
  const [responseTimes, setResponseTimes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [astronauts, setAstronauts] = useState([]);
  const [selectedAstronaut, setSelectedAstronaut] = useState("None");
  const interval = 3000;

  const handleIncomingMessage = (message) => {
    if (message.sender) {
      setMessages((prev) => [message, ...prev].slice(0, 50));
    }
  };

  // Update response times when receiving a message
  const updateResponseTimes = (message) => {
    if (message.sender === null) {
      const responseTime = parseFloat(message.message);
      if (!isNaN(responseTime)) {
        setResponseTimes((prev) => [...prev, responseTime].slice(-10));
      }
    }
  };

  // Fetch all astronauts once
  const fetchAstronauts = async () => {
    try {
      const data = await getAllAstronauts();
      setAstronauts(data);
    } catch (error) {
      console.error("Error fetching astronauts:", error);
    }
  };

  // Fetch filtered messages based on astronaut and search term
  const fetchFilteredMessages = async () => {
    try {
      let data;
      if (selectedAstronaut === "None" && !searchTerm) {
        data = await getMessages(1);
      } else if (selectedAstronaut === "None") {
        data = await getMessagesByMatchingSubstring(1, searchTerm);
      } else if (!searchTerm) {
        data = await getMessagesBySenderName(1, selectedAstronaut);
      } else {
        data = await getMessagesByMatchingSubstringAndSender(1, selectedAstronaut, searchTerm);
      }
      setMessages(data);
    } catch (error) {
      console.error("Error fetching filtered messages:", error);
    }
  };

  // Fetch latest spaceship message and update response times
  // const fetchSpaceshipMessage = async () => {
  //   try {
  //     const data = await getLatestMessage(1);
  //     if (data.sender === null) {
  //       updateResponseTimes(data);
  //     }
  //   } catch (error) {
  //     console.error("Error fetching the latest message:", error);
  //   }
  // };

  // Handle changes in search term and apply appropriate filters
  const handleSearchChange = async (e) => {
    const substring = e.target.value;
    setSearchTerm(substring);
    await fetchFilteredMessages();
  };

  // Handle changes in selected astronaut and apply appropriate filters
  const handleAstronautChange = async (e) => {
    const selected = e.target.value;
    setSelectedAstronaut(selected);
    await fetchFilteredMessages();
  };

  // Set up intervals for fetching data
  useEffect(() => {
    fetchAstronauts();

    const url = import.meta.env.VITE_API_URL;
    const socket = new SockJS(`${url}/ws`);
    const stompClient = Stomp.over(socket);
  
    stompClient.connect({}, () => {
      stompClient.subscribe("/topic/messages", (message) => {
        try {
          const parsedMessage = JSON.parse(message.body);
  
          if (parsedMessage) {
            if (parsedMessage.sender) {
              localStorage.setItem(`message_${parsedMessage.id}`, JSON.stringify(parsedMessage));
              handleIncomingMessage(parsedMessage);
            } else {
              localStorage.setItem(`responseTime_${parsedMessage.id}`, JSON.stringify(parsedMessage));
              updateResponseTimes(parsedMessage);
            }
          }
          } catch (error) {
            console.error("Failed to process sensor data:", error);
          }
        });
      });
  }, []);
    // const intervalId = setInterval(fetchFilteredMessages, interval * 3);
    // fetchFilteredMessages(); // Initial fetch
    // return () => clearInterval(intervalId);
//  }, [searchTerm, selectedAstronaut]);

  // useEffect(() => {
  //   const fetchLatestInterval = setInterval(fetchSpaceshipMessage, interval);
  //   return () => clearInterval(fetchLatestInterval);
  // }, []);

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
