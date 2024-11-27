import React, { useState } from "react";
import ReactModal from "react-modal";
import pfp from "../assets/default.png";

function AddAstronautModal({ isOpen, onClose, onAdd }) {
  const [astronautData, setAstronautData] = useState({
    name: "",
    role: "",
    status: "Normal", //implement this in the api, or based on values
    imgSrc: pfp,
  });

  const handleAdd = () => {
    if (astronautData.name.trim()) {
      onAdd(astronautData);
      setAstronautData({ name: "", role: "", status: "Normal", imgSrc: pfp }); // Reset form
      onClose();
    }
  };

  return (
    <ReactModal
      isOpen={isOpen}
      onRequestClose={onClose}
      closeTimeoutMS={300}
      overlayClassName={{
        base: "ReactModal__Overlay",
        afterOpen: "ReactModal__Overlay--after-open",
        beforeClose: "ReactModal__Overlay--before-close",
      }}
      className={{
        base: "ReactModal__Content",
        afterOpen: "ReactModal__Content--after-open",
        beforeClose: "ReactModal__Content--before-close",
      }}
      contentLabel="Add Astronaut"
    >
      <h3>Add Astronaut</h3>
      <input
        type="text"
        placeholder="Name"
        value={astronautData.name}
        onChange={(e) => setAstronautData({ ...astronautData, name: e.target.value })}
        style={{
          padding: "10px",
          border: "1px solid #ccc",
          borderRadius: "4px",
          flex: 1,
          marginRight: "20px"
        }}
      />
      <select
        value={astronautData.role}
        onChange={(e) => setAstronautData({ ...astronautData, role: e.target.value })}
        style={{
          padding: "10px",
          border: "1px solid #ccc",
          borderRadius: "4px",
          flex: 1,
          backgroundColor: "#111"
        }}
      > 
        <option value="" disabled hidden>Select Role</option>
        <option value="Commander">Commander</option>
        <option value="Pilot">Pilot</option>
        <option value="Doctor">Doctor</option>
        <option value="Engineer">Engineer</option>
        <option value="Scientist">Scientist</option>
      </select>
      <div>
        <button onClick={handleAdd}
        style={{
          padding: "10px 20px",
          backgroundColor: "#007bff",
          color: "#fff",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          marginTop: "15px",
          marginRight: "38px"
        }}>Add</button>
        <button onClick={onClose}>Cancel</button>
      </div>
    </ReactModal>
  );
}

export default AddAstronautModal;
