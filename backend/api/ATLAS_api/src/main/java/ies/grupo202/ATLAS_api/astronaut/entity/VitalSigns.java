package ies.grupo202.ATLAS_api.astronaut.entity;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
public class VitalSigns {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(mappedBy = "vitalSigns", fetch = FetchType.LAZY)
    private Long astronautId;

    private Double heartRate;
    private Double bloodPressure;
    private Double bodyTemperature;
    private Double oxygenLevel;
    private LocalDateTime lastUpdate;

    public VitalSigns(Long astronautId, Double heartRate, Double bloodPressure, Double bodyTemperature,
            Double oxygenLevel) {
        this.astronautId = astronautId;
        this.heartRate = heartRate;
        this.bloodPressure = bloodPressure;
        this.bodyTemperature = bodyTemperature;
        this.oxygenLevel = oxygenLevel;
        // Set the last update to the instant the object is created
        this.lastUpdate = LocalDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public Long getAstronautId() {
        return astronautId;
    }

    public void setAstronautId(Long astronautId) {
        this.astronautId = astronautId;
    }

    public Double getHeartRate() {
        return heartRate;
    }

    public void setHeartRate(Double heartRate) {
        this.heartRate = heartRate;
    }

    public Double getBloodPressure() {
        return bloodPressure;
    }

    public void setBloodPressure(Double bloodPressure) {
        this.bloodPressure = bloodPressure;
    }

    public Double getBodyTemperature() {
        return bodyTemperature;
    }

    public void setBodyTemperature(Double bodyTemperature) {
        this.bodyTemperature = bodyTemperature;
    }

    public Double getOxygenLevel() {
        return oxygenLevel;
    }

    public void setOxygenLevel(Double oxygenLevel) {
        this.oxygenLevel = oxygenLevel;
    }

    public LocalDateTime getLastUpdate() {
        return lastUpdate;
    }

    public void setLastUpdate(LocalDateTime lastUpdate) {
        this.lastUpdate = lastUpdate;
    }
}
