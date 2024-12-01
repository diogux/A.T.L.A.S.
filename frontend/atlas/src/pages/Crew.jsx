import React, { useState, useEffect } from "react";
import "../atlas.css";
import Navbar from "../components/Navbar";
import Status from "../components/Status";
import AddAstronautModal from "../components/AddAstronautModal"; // Import the modal
import logo from "../assets/atlas_logo.png";
import pfp from "../assets/default.png";
import body from "../assets/astronaut.png";
import Gauge from "../components/Gauge";
import { getAllAstronauts } from "../api/astronauts-consumer"; // Import the API method
import { getVitalSigns } from "../api/vitalSigns-consumer";

function App() {
  const [astronauts, setAstronauts] = useState([]);
  const [selectedAstronaut, setSelectedAstronaut] = useState(null);
  const [vitals, setVitals] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fetch astronauts from the API
  useEffect(() => {
    const fetchAstronauts = async () => {
      try {
        const data = await getAllAstronauts(); // Fetch from API
        setAstronauts(data);
        if (data.length > 0) {
          setSelectedAstronaut(data[0]); // Set the first astronaut as selected
        }
      } catch (error) {
        console.error("Error fetching astronauts:", error);
      }
    };

    fetchAstronauts();
  }, []);

  // Fetch vitals of the selected astronaut
  useEffect(() => {
    if (!selectedAstronaut) return;

    const fetchVitals = async () => {
      try {
        const data = await getVitalSigns(selectedAstronaut.id);
        if (data) {
          setVitals(data);
        }
      } catch (error) {
        console.error("Error fetching vitals:", error);
      }
    };

    fetchVitals();
  }, [selectedAstronaut]);

  // // Handle adding a new astronaut
  // const addAstronaut = (newAstronaut) => {
  //   if (astronauts.length >= 6) {
  //     alert("Maximum of 6 astronauts allowed.");
  //     return;
  //   }
  //   const newId = astronauts.length + 1;
  //   setAstronauts([...astronauts, { ...newAstronaut, id: newId }]);
  // };

  return (
    <div className="app-container">
      <div className="crew-container">
        <div className="header">A.T.L.A.S. CREW</div>

        <Status />

        <div className="metrics-container">
          {vitals ? (
            <>
              <div className="gauge-row">
                <Gauge label="Body Temp" value={vitals.bodyTemperature} unit="°C" />
                <p>{selectedAstronaut?.name.toUpperCase()}'S VITALS</p>
                <Gauge label="Heart Rate" value={vitals.heartRate} unit="BPM" />
              </div>

              <div className="gauge-row-with-rocket">
                <div className="gauge-column">
                  <Gauge label="Oxygen Level" value={vitals.oxygenLevel} unit="%" />
                </div>
                <div className="rocket-container">
                  <img className="body-image" src={body} alt="Body" />
                </div>
                <div className="gauge-column">
                  <Gauge label="Blood Pressure" value={vitals.bloodPressure} unit="mmHg" />
                </div>
              </div>
            </>
          ) : (
            <p>No astronaut vitals to display.</p>
          )}
        </div>

        <div className="astronaut-list">
          {/* <button
            className="add-astronaut-button"
            onClick={() => setIsModalOpen(true)}
            disabled={astronauts.length >= 6}
          >
            + Add Astronaut
          </button>
          <AddAstronautModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onAdd={addAstronaut}
          /> */}
          {astronauts.map((astronaut) => (
            <div
              key={astronaut.id}
              className={`astronaut ${selectedAstronaut?.id === astronaut.id ? "selected" : ""}`}
              onClick={() => setSelectedAstronaut(astronaut)}
            >
              <img src={pfp} alt={astronaut.name} className="astronaut-image" />
              <div className="astronaut-info">
                <h4>{astronaut.name}</h4>
                <p>Role: <span>{astronaut.role}</span></p>
                <p>Status: <span>Normal</span></p>  {/*implement logic to calculate status based on vitalsigns*/}
              </div>
            </div>
          ))}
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
