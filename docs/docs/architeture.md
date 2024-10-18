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