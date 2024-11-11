// App.js
import React from "react";
import Dashboard from "../components/Dashboard";
import styled from "styled-components";

// eu depois tenho de fazer com que o dashboard seja uma página e não um componente
const AppContainer = styled.div`
  background-color: #121530;
  color: white;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
`;

function App() {
  return (
    <AppContainer>
      <Dashboard />
    </AppContainer>
  );
}

export default App;
