import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
    faCheckCircle, 
    faHeartbeat, 
    faGlobe, 
    faCompass, 
    faThermometerHalf, 
    faBatteryHalf, 
    faSatelliteDish 
} from '@fortawesome/free-solid-svg-icons';

function Status({ statusItems }) {
    return (
        <div className="status-section">
            {statusItems.map((item, index) => (
                <div key={index} className={`status-item ${item.className || ''}`}>
                    <span className="status-icon">
                        <FontAwesomeIcon icon={item.icon} />
                    </span>
                    {item.title}<br/>{item.status}
                </div>
            ))}
        </div>
    );
}

// Default props with Font Awesome icons
Status.defaultProps = {
    statusItems: [
        { title: "ALL SYSTEMS CHECK", status: "Normal", icon: faCheckCircle },
        { title: "LIFE SUPPORT", status: "Normal", icon: faHeartbeat },
        { title: "SURROUNDINGS", status: "No threats detected", icon: faGlobe },
        { title: "NAVIGATION SYSTEM", status: "New trajectory defined", icon: faCompass, className: "status-item-navigation" },
        { title: "THERMAL SYSTEM", status: "Normal", icon: faThermometerHalf },
        { title: "POWER SYSTEM", status: "Battery level: 45%", icon: faBatteryHalf, className: "status-item-power" },
        { title: "COMMUNICATIONS", status: "Normal", icon: faSatelliteDish }
    ]
};

export default Status;
