import Navbar from "../components/Navbar";
import Status from "../components/Status";
import logo from "../assets/atlas_logo.png";
import { useState } from "react";
import { getReport } from "../api/report-consumer";
import UserProfile from "../components/UserProfile";
import Logout from "../components/Logout";

function App() {
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [averages, setAverages] = useState(null); // State for averages
  const [reportTemplate, setReportTemplate] = useState("");
  const [errorMsg, setErrorMsg] = useState("Please select a timeframe to generate a report.");

  const handleApiCall = async () => {
    console.log("Start Time:", startTime);
    console.log("End Time:", endTime);
    // setErrorMsg("");
    console.log(errorMsg);

    const startTimeFormatted = new Date(startTime).toISOString().slice(0, 19);
    const endTimeFormatted = new Date(endTime).toISOString().slice(0, 19);

    if (!startTime || !endTime) {
      setErrorMsg("Please select a timeframe to generate a report.");
      return;
    }

    let data = null;

    if (startTime >= endTime) {
      setErrorMsg("End time must be after start time.");
      return;
    } else {
     data = await getReport(1, startTimeFormatted, endTimeFormatted);
    }

    if (data && data.length > 0) {
      generateReport(data);
    } else {
      setErrorMsg("");
      setReportTemplate("");
      setAverages(null); // Clear averages if no data
    }
  };

  const generateReport = (reports) => {
    const totals = reports.reduce(
      (acc, report) => {
        acc.cabinTemperature += report.cabinTemperature || 0;
        acc.cabinPressure += report.cabinPressure || 0;
        acc.co2Level += report.co2Level || 0;
        acc.velocity += report.velocity || 0;
        acc.altitude += report.altitude || 0;
        return acc;
      },
      { cabinTemperature: 0, cabinPressure: 0, co2Level: 0, velocity: 0, altitude: 0 }
    );

    const count = reports.length;

    const calculatedAverages = {
      cabinTemperature: (totals.cabinTemperature / count).toFixed(2),
      cabinPressure: (totals.cabinPressure / count).toFixed(2),
      co2Level: (totals.co2Level / count).toFixed(2),
      velocity: (totals.velocity / count).toFixed(2),
      altitude: (totals.altitude / count).toFixed(2),
      count,
    };

    setAverages(calculatedAverages);
  };

  return (
    <div className="app-container">
      <div className="alert-container">
        <div className="header">A.T.L.A.S. REPORTS</div>

        <Status />

        <div className="reports-container">

<div className="input-row">
    <div className="input-group">
      <label htmlFor="start-time">Start Time</label>
      <input
        type="datetime-local"
        id="start-time"
        value={startTime}
        onChange={(e) => setStartTime(e.target.value)}
        className="input-field"
      />
    </div>
    <div className="input-group">
      <label htmlFor="end-time">End Time</label>
      <input
        type="datetime-local"
        id="end-time"
        value={endTime}
        onChange={(e) => setEndTime(e.target.value)}
        className="input-field"
      />
    </div>
    <div className="input-group">

      <label htmlFor="b">&nbsp;</label>
    <button id="b" onClick={handleApiCall} className="button-primary">
      Create Reports
    </button>

    </div>
    {/* <button onClick={handleApiCall} className="button-primary">
      Create Reports
    </button> */}
  </div>


          {averages && (
            <div className="report-template">
              <h3>ATLAS Mission Report</h3>
              <p><strong>Timeframe:</strong> {new Date(startTime).toLocaleString()} to {new Date(endTime).toLocaleString()}</p>
              <p><strong>Reported by:</strong> Reporting Officer</p>

              <p>During the specified timeframe, the onboard sensors recorded the following averages key metrics:</p>

              <ul>
                <li>
                  <strong>Cabin Temperature:</strong> {averages.cabinTemperature} °C — ensuring optimal conditions for crew comfort.
                </li>
                <li>
                  <strong>Cabin Pressure:</strong> {averages.cabinPressure} Pa — within the expected operational range.
                </li>
                <li>
                  <strong>CO2 Levels:</strong> {averages.co2Level} ppm — remained within acceptable safety parameters.
                </li>
                <li>
                  <strong>Velocity:</strong> {averages.velocity} m/s — reflecting steady propulsion performance.
                </li>
                <li>
                  <strong>Altitude:</strong> {averages.altitude} meters — indicating consistent orbital stability.
                </li>
              </ul>

              <h4>Summary</h4>
              <p>
                Overall, the spacecraft systems operated nominally during the observed timeframe.
                The recorded metrics confirm that all critical systems are functioning as expected.
              </p>

              <p><strong>Date:</strong> {new Date().toLocaleDateString()}</p>
            </div>
          )}

          {!averages && (
            <div className="metrics-container">
              <p>{errorMsg}</p>
            </div>
          )}
        </div>

        <Navbar />

        <div className="logo-section">
          <img src={logo} alt="ATLAS Logo" className="logo-image" />
        </div>
        <div className="user-section">
            <UserProfile />
            <Logout />
          </div>
      </div>
    </div>
  );
}

export default App;
