---
sidebar_position: 3
---

# Architecture Components


```mermaid
graph LR
    DS["Data Source
        Simulated telemetry data"]
    MB["Message Broker
        Kafka"]
    DB[(Database
        TimeScaleSQL)]
    RDS[Persistence Data Service]
    TS[Telemetry Service]
    RS[Report Service]
    CLS[Communication Log Service]

    AS[Real Time Data-Processing Service]
    HPS[HomePage Service]

    FC[Cache
        Redis]
    FE["Frontend
        Web app"] 
    RP[Reverse Proxy
        NGINX]
    subgraph Backend
        AS
        HPS
        RDS
        TS
        DB
        RS
        CLS
    end

    RDS -->DB
    TS --> RS
    TS --> CLS
    DB --> TS

    DS --> MB
    MB --> AS
    AS --> RDS
    AS --> HPS


    FE <--> RP
    RP <--> Backend
    FE <--> FC
```


# A.T.L.A.S. Project

## Architecture Overview

The A.T.L.A.S. project architecture focuses on scalability, resilience, and efficiency. By using Kafka as a message broker, the system handles real-time, large-scale telemetry data streams asynchronously. TimeScaleDB specializes in time-series data, ensuring efficient storage and retrieval for analysis. Redis boosts performance by caching critical data for fast access, while NGINX ensures secure, optimized communication frontend-backend through request routing. The microservices approach enhances fault tolerance, allowing services to operate independently, and modularity simplifies testing and deployment using JUnit and Mockito.

---

## System Components

### Data Source
We chose to implement a Python script to generate simulated telemetry data for the spaceship. This represents the sensors on the spaceship, which continuously generate telemetry data (e.g., temperature, fuel levels, system health metrics). The data is fed into the system in real-time.

### Database
TimeScaleDB will be the primary database for our project. This database is an extension of PostgreSQL, and it specializes in handling “time-series” data, so it’s the perfect choice for A.T.L.A.S. Given that we will have a substantial amount of telemetry data generated from the spaceship, TimeScaleDB offers efficient storage and retrieval capabilities for this data.

### Backend
Spring boot is the project’s backend framework. It is divided into some services that have as functions data validation and analyzing the sensor data; triggering alerts and generating reports. The modules are:
- **Telemetry Service**
- **Real-time Data Service**
- **Report Service**
- **Communication Log Service**

### Cache
Redis as a cache option has an important role in the frontend part of the application. Taking in consideration the system can go offline, it is important for the users to have access to the history of reports.

### Reverse Proxy
NGINX serves as a reverse proxy, routing HTTP requests from the client (crew members or mission control) to the backend. It acts as the entry point for the system, improving security and performance by distributing incoming traffic across multiple backend instances.

### Message Broker
We chose to use Kafka to facilitate real-time data streaming between the data generation script and Spring-Boot. Kafka will handle the ingestion of telemetry data to ensure efficient management. This will make sure that all of the data will be securely transmitted to the backend and therefore make sure that the users will get all of the data.  

### Frontend
React is the project’s framework. It helps the system making code easier to manage and scale. The React focuses on efficiently updating and rendering the right components when data changes, improving performance.

---

## Module Interactions

### 1. Telemetry Service
- **Purpose:** Fetches data from the database and processes it.
- **Interaction:** Other services request telemetry data from this service instead of querying the database.
- **What it should do:**
  - Return telemetry data for a specific time.
  - Return telemetry data for a specific query.
  - **Important Note:** This should sanitize any queries, or better yet, we should have UI elements instead of a query input.

### 2. Real-time Data Service
- **Purpose:** Listens to and processes all real-time data from Kafka, making it available to other services, such as the Telemetry Service.
- **Interaction:** Consumes data from Kafka, processes and saves it in the database.
- **What it should do:**
  - Listens for telemetry data from Kafka.
  - Processes and validates the data.
  - Should save the data on the database for persistence.
  - Check for any alerts (`checkAlerts()`).

### 3. Report Service
- **Purpose:** Generates reports summarizing telemetry data over a specific period of time.
- **Interaction:** Requests data from the Telemetry Service to generate reports.
- **What it should do:**
  - Sends the needed query information to the Telemetry Service, and gets back the information in the specific time-period mentioned.
  - Organizes the data in a more consumable way for a report.

### 4. Communication Log Service
- **Purpose:** Generates a response time graph and message log utilizing telemetry data over a specific period of time.
- **Interaction:** Requests data from the Telemetry Service to generate communication logs & response time graphs.
- **What it should do:**
  - Sends to the Telemetry Service, and gets back the information in the specific time-period mentioned.
  - Organizes the data in a more consumable way for a report.


## Sequence Diagram

```mermaid
sequenceDiagram
    participant DS as Data Source
    participant K as Kafka
    participant RTDPS as Real Time Data-Processing Service
    participant PDS as Persistence Data Service
    participant DB as Database
    participant TS as Telemetry Service
    participant HPS as HomePage Service
    participant RS as Report Service
    participant CLS as Communication Log Service
    participant FE as Frontend

    DS->>K: Send telemetry data
    K->>RTDPS: Consume data
    RTDPS->>RTDPS: Process and validate data
    RTDPS->>RTDPS: Check for alerts
    RTDPS->>PDS: Send processed data
    PDS->>DB: Save data
    RTDPS->>HPS: Send real-time data
    HPS->>FE: Update homepage (POST)

    alt Generate Report
        FE->>RS: Request report
        RS->>TS: Request data for time period
        TS->>DB: Query data
        DB->>TS: Return data
        TS->>RS: Return processed data
        RS->>RS: Organize data for report
        RS->>FE: Send report
    end

    alt Communication Log
        FE->>CLS: Request communication log
        CLS->>TS: Request data for time period
        TS->>DB: Query data
        DB->>TS: Return data
        TS->>CLS: Return processed data
        CLS->>CLS: Generate response time graph and message log
        CLS->>FE: Send communication log and graph
    end
```
