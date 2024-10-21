---
sidebar_position: 3
---

# Architecture Components


```mermaid
graph TD
    A("DATA SOURCE") -->|Produces data| B("MESSAGE BROKER (Kafka)")
    B -->|Consumes messages| C("BACKEND (Spring)")
    C <-->|Reads/Writes| D[("DATABASE (TimeScaleSQL)")]
    C <-->|Reads/Writes| E[("CACHE (Redis)")]
    F("TESTING (JUnit/Mockito)") -->|Tests| C
    G("REVERSE PROXY (NGINX)") -->|Routes requests| C
    H[Client] -->|Sends requests| G
```



# Spaceship Monitoring System - Microservices Overview

This project monitors the telemetry data of a spaceship using a modular microservice architecture. Each service is designed to be independent and interacts with other services rather than directly accessing the database. This approach enhances scalability, maintainability, and separation of concerns.

## Services Overview

<h2 style={{ color: 'red' }}>Dúvida:</h2>

#### Os dados devem ir primeiro para a API do frontend, e em seguida para a base de dados certo? Assim os dados têm menos delay e n é preciso aceder mts vezes à bd etc
<span style={{ color: 'red' }}>-------------------</span>

### 1. **Telemetry Service**
   - **Purpose**: Fetches data from the database and processes it.
   - **Interaction**: Other services request telemetry data from this service instead of querying the database.
   - **What it should do:**:
     - Return telemetry data for a specific time.
     - Return telemtry data for a specific query. 
     - `Important note`: This should sanatize any queries, or better yet, we should have UI elements instead of a query input.

### 69. **Real-time Data Service**
   - **Purpose**: Listens to and processes all real-time data from Kafka, making it available to other services.
   - **Interaction**: Consumes data from Kafka and processes it for other services, such as the HomePage Service, Telemetry Service, and Alert Service.
   - **What it should do**:
     - Listens for telemetry data from Kafka.
     - Processes and validates the data 
     - Should save the data on the database for persistency <span style={{ color: 'red' }}>ahm talvez?</span>
     - Check for any alerts (<span style={{ color: 'red' }}>To be decided if the alerts come in the script or nah</span>)

<span style={{ color: 'red' }}>talvez o real-time dê post em vez do homepage?</span>
<span style={{ color: 'red' }}>nesse caso n iria haver o homepage service</span>

### 2. **HomePage Service**
   - **Purpose**: Displays spaceship data on the homepage by fetching telemetry information from the RTD (Real-time Data) service.
   - **Interaction**: Gets the data and communicates it. 
   - **What it should do**:
     - Post the data processed from the RTD service to the frontend.

<!-- ### Este é inútil talvez né
### 2. **Homepage Service**
   - **Purpose**: Displays spaceship data on the homepage by fetching telemetry information.
   - **Interaction**: Consumes telemetry data from Kafka and provides it to the frontend via a RestAPI.
   - **What it should do**:
     - The HomePage Service listens for messages from Kafka (representing real-time telemetry data).
     - When it receives a message, it processes the data and makes it available to the frontend.
     - The data can be served via a REST API or streamed to the frontend using WebSockets or Server-Sent Events (SSE) for real-time updates. -->


### 3. **Report Service**
   - **Purpose**: Generates reports summarizing telemetry data over a specific period of time.
   - **Interaction**: Requests data from the Telemetry Service to generate reports. 
   - **Endpoints**:
     - `POST /report/generate?days=x`: Generates a report for the last x days by fetching data from the Telemetry Service.
     - `GET /report/latest`: Fetches the most recent report.

### 4. **Alert Service**
   - **Purpose**: Monitors telemetry data and sends out alerts when specific thresholds are exceeded (e.g., overheating, low fuel).
   - **Interaction**: Receives data from the Telemetry Service and can notify other services or send alerts via email/SMS.
   - **Endpoints**:
     - `POST /alert/check-thresholds`: Checks telemetry data for thresholds and sends alerts.
     - `GET /alert/status`: Returns the status of the last alert.

### 5. **Analytics Service**
   - **Purpose**: Analyzes telemetry data trends, patterns, or predictions (e.g., predictive maintenance).
   - **Interaction**: Fetches historical telemetry data from the Telemetry Service for analysis.
   - **Endpoints**:
     - `POST /analytics/predict?days=x`: Generates predictions for the next x days based on past data.
     - `GET /analytics/trends?days=x`: Returns trends over the last x days.


## Communication Strategy
- Services communicate with each other over RESTful APIs or through a **message broker** like Kafka.
- A **service discovery** mechanism (e.g., Consul or Eureka) can be used to dynamically discover services.

## Additional Features
- **Scalability**: Each service can be independently scaled depending on the system's load.
- **Decoupling**: Services are loosely coupled and can be modified or replaced without affecting the rest of the system.
