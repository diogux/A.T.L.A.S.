import Navbar from "../components/Navbar";
import Status from "../components/Status";
import logo from "../assets/atlas_logo.png";
import AlertCard from "../components/AlertCard";

import { faCheckCircle, faHeartbeat, faGlobe, faCompass, faThermometerHalf, faBatteryHalf, faSatelliteDish } from "@fortawesome/free-solid-svg-icons";
// Temporary
const statusData = [
  { title: "ALL SYSTEMS CHECK", status: "Normal", icon: faCheckCircle },
  { title: "LIFE SUPPORT", status: "Normal", icon: faHeartbeat },
  { title: "SURROUNDINGS", status: "No threats detected", icon: faGlobe },
  { title: "NAVIGATION SYSTEM", status: "New trajectory defined", icon: faCompass, className: "status-item-navigation" },
  { title: "THERMAL SYSTEM", status: "Normal", icon: faThermometerHalf },
  { title: "POWER SYSTEM", status: "Battery level: 45%", icon: faBatteryHalf, className: "status-item-power" },
  { title: "COMMUNICATIONS", status: "Normal", icon: faSatelliteDish }
];
const alerts = [
  {
    type: "THERMAL SYSTEM",
    date: "Oct 13 2024",
    status: "High Temperature detected",
    cause: "Systems overheating due to fan dust accumulation.",
    severity: "high",
  },
  {
    type: "LIFE SUPPORT",
    date: "Oct 10 2024",
    status: "O2 levels below normal",
    cause: "Lua Dipa’s O2 levels are below normal parameters.",
    severity: "high",
  },
  {
    type: "NAVIGATION SYSTEM",
    date: "Sept 17 2024",
    status: "Route might have collisions",
    cause: "Meteor route may coincide with ship’s route.",
    severity: "medium",
  },
  {
    type: "COMMUNICATION",
    date: "July 21 2024",
    status: "High ping between messages",
    cause: "Low wi-fi.",
    severity: "medium",
  },
  {
    type: "NAVIGATION SYSTEM",
    date: "May 20 2024",
    status: "New trajectory approved",
    cause: "Mona Luísa approved new trajectory request.",
    severity: "low",
  },
  {
    type: "SURROUNDINGS",
    date: "May 9 2024",
    status: "Possible collision with body",
    cause: "Meteor route will likely coincide with ship’s route. Action required!",
    severity: "high",
  },
];

function App() {
    return (
 <div className="app-container">
      <div className="crew-container">
      <div className="header">A.T.L.A.S. ALERTS</div>

      <Status statusItems={statusData} />
    <div className="alerts-container">
        {alerts.map((alert, index) => (
            <AlertCard key={index} alert={alert} />
        ))}
        </div>
  
    <div className="astronaut-list">
      {/* <button className="add-astronaut-button">+ Add Astronaut</button>
      {astronauts.map((astronaut, index) => (
        <div key={index} className="astronaut">
          <img src={astronaut.imgSrc} alt={astronaut.name} className="astronaut-image" />
          <div className="astronaut-info">
            <h4>{astronaut.name}</h4>
            <p>Status: <span>{astronaut.status}</span></p>
          </div>
        </div>
      ))} */}
    </div>

      <Navbar />
      <div className="logo-section">
        {/* <img className="logo-image" src={logo} alt="ATLAS Logo" /> */}
      </div>
      </div>
    </div>
    )
  }
  
  export default App;