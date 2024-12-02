package ies.grupo202.ATLAS_api.spaceship.services;

import lombok.AllArgsConstructor;
import ies.grupo202.ATLAS_api.spaceship.entities.Alert;
import ies.grupo202.ATLAS_api.spaceship.entities.Spaceship;
import ies.grupo202.ATLAS_api.spaceship.entities.SpaceshipSensorData;
import ies.grupo202.ATLAS_api.spaceship.entities.Enums.ShipSystem;
import ies.grupo202.ATLAS_api.spaceship.entities.Enums.Priority;
import ies.grupo202.ATLAS_api.spaceship.repositories.SpaceshipRepository;
import ies.grupo202.ATLAS_api.spaceship.repositories.AlertRepository;
import ies.grupo202.ATLAS_api.spaceship.repositories.SpaceshipSensorDataRepository;
import jakarta.annotation.PostConstruct;

import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.ArrayList;
import java.util.Optional;
import java.util.Map;
import java.util.HashMap;

//import org.springframework.cglib.core.Local;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
//import java.time.format.DateTimeFormatter;

import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class SpaceshipService {

    private SpaceshipRepository spaceshipRepository;
    private SpaceshipSensorDataRepository spaceshipSensorDataRepository;
    private AlertRepository alertRepository;


    @PostConstruct
    public void init() {
        createDefaultSpaceship();
    }
    
    public void createDefaultSpaceship(){
        if (spaceshipRepository.count() == 0) {
            Spaceship ship = new Spaceship();
            ship.setName("Spaceship 1");
            ship.setStatus("Active");
            spaceshipRepository.save(ship);
        }
    }

    public List<Spaceship> getAllSpaceships() {
        return spaceshipRepository.findAll();
    }

    public Spaceship getSpaceshipById(Long id) {
        Optional<Spaceship> spaceship = spaceshipRepository.findById(id);
        return spaceship.get();
    }

    public Spaceship createSpaceship(Spaceship spaceship) {
        return spaceshipRepository.save(spaceship);
    }

    public Spaceship updateSpaceship(Spaceship spaceship) {
        return spaceshipRepository.save(spaceship);
    }

    public void deleteSpaceship(Long id) {
        spaceshipRepository.deleteById(id);
    }

    public void deleteAllSpaceships() {
        spaceshipRepository.deleteAll();
    }

    public List<SpaceshipSensorData> getAllSpaceshipSensorData() {
        return spaceshipSensorDataRepository.findAll();
    }

    public SpaceshipSensorData getSpaceshipSensorDataById(Long id) {
        Optional<SpaceshipSensorData> spaceshipSensorData = spaceshipSensorDataRepository.findById(id);
        return spaceshipSensorData.get();
    }

    public SpaceshipSensorData createSpaceshipSensorData(Long spaceshipId, SpaceshipSensorData spaceshipSensorData) {
        Spaceship spaceship = getSpaceshipById(spaceshipId);
        spaceshipSensorData.setSpaceship(spaceship);
        return spaceshipSensorDataRepository.save(spaceshipSensorData);
    }

    public SpaceshipSensorData createSensorDataByMessage(Long spaceshipId, List<Double> values, LocalDateTime timestamp) {
        Spaceship spaceship = getSpaceshipById(spaceshipId);
        SpaceshipSensorData sensorData = new SpaceshipSensorData();
        sensorData.setSpaceship(spaceship);
        sensorData.setCabinTemperature(values.get(0));
        sensorData.setCabinPressure(values.get(1));
        sensorData.setCo2Level(values.get(2));
        sensorData.setPpo2Level(values.get(3));
        sensorData.setIntTemperature(values.get(4));
        sensorData.setExtTemperature(values.get(5));
        sensorData.setHumidity(values.get(6));
        sensorData.setBattery(values.get(7));
        sensorData.setVelocity(values.get(8));
        sensorData.setAltitude(values.get(9));
        sensorData.setApogee(values.get(10));
        sensorData.setPerigee(values.get(11));
        sensorData.setInclination(values.get(12));
        sensorData.setRange(values.get(13));
        sensorData.setTimestamp(timestamp);
        return spaceshipSensorDataRepository.save(sensorData);
    }

    public void deleteAllSpaceshipSensorData() {
        spaceshipSensorDataRepository.deleteAll();
    }

    public List<SpaceshipSensorData> getSpaceshipSensorDataByTimestamp(Long id, String TIMESTAMP) {
        Spaceship spaceship = getSpaceshipById(id);
        List<SpaceshipSensorData> sensorData = spaceship.getSensorData();

        LocalDateTime timestamp = LocalDateTime.parse(TIMESTAMP);
        List<SpaceshipSensorData> result = new ArrayList<>();
        for (SpaceshipSensorData data : sensorData) {
            if (data.getTimestamp().equals(timestamp)) {
                result.add(data);
            }
        }

        return result;
    }

    public List<SpaceshipSensorData> getSpaceshipSensorDataBySpaceshipId(Long id) {
        Spaceship spaceship = getSpaceshipById(id);
        return spaceship.getSensorData();
    }

    public List<SpaceshipSensorData> getSpaceshipSensorDataByTimestamp(String TIMESTAMP) {
        List<SpaceshipSensorData> sensorData = getAllSpaceshipSensorData();
        LocalDateTime timestamp = LocalDateTime.parse(TIMESTAMP);
        System.out.println(timestamp);
        List<SpaceshipSensorData> result = new ArrayList<>();
        for (SpaceshipSensorData data : sensorData) {
            if (data.getTimestamp().equals(timestamp)) {
                result.add(data);
            }
        }

        return null;
    }

    public Spaceship updateSpaceshipStatus(Long id, String newStatus) {
        Optional<Spaceship> spaceshipOptional = spaceshipRepository.findById(id);
        if (spaceshipOptional.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Spaceship not found");
        }
        Spaceship spaceship = spaceshipOptional.get();
        spaceship.setStatus(newStatus);
        return spaceshipRepository.save(spaceship);
    }

    public SpaceshipSensorData getLatestSpaceshipSensorData(Long id) {
        Spaceship spaceship = getSpaceshipById(id);
        List<SpaceshipSensorData> sensorData = spaceship.getSensorData();
        if (sensorData.isEmpty()) {
            return null;
        }
        return sensorData.get(sensorData.size() - 1);
    }
    
    // public void checkSpaceshipStatus(Long id) {
    //     Spaceship spaceship = getSpaceshipById(id);
    //     List<SpaceshipSensorData> sensorData = spaceship.getSensorData();
    //     if (!sensorData.isEmpty()) {
            
    //         // Get the latest sensor data
    //         SpaceshipSensorData latestSensorData = sensorData.get(sensorData.size() - 1);
            
    //         // Define normal ranges for each sensor
    //         final Map<String, Map<String, Double>> NORMAL_RANGES = new HashMap<>();
    //         NORMAL_RANGES.put("cabinTemperature", Map.of("min", 17.0, "max", 28.0));
    //         NORMAL_RANGES.put("cabinPressure", Map.of("min", 0.95, "max", 1.15));
    //         NORMAL_RANGES.put("co2Level", Map.of("min", 320.0, "max", 480.0));
    //         NORMAL_RANGES.put("ppo2Level", Map.of("min", 20.0, "max", 23.0));
    //         NORMAL_RANGES.put("intTemperature", Map.of("min", 12.0, "max", 33.0));
    //         NORMAL_RANGES.put("extTemperature", Map.of("min", -90.0, "max", 40.0));
    //         NORMAL_RANGES.put("humidity", Map.of("min", 25.0, "max", 75.0));
    //         NORMAL_RANGES.put("battery", Map.of("min", 30.0, "max", 95.0));
    //         NORMAL_RANGES.put("velocity", Map.of("min", 2000.0, "max", 7000.0));
    //         NORMAL_RANGES.put("altitude", Map.of("min", 500.0, "max", 300000.0));
    //         NORMAL_RANGES.put("apogee", Map.of("min", 400.0, "max", 450000.0));
    //         NORMAL_RANGES.put("perigee", Map.of("min", 250.0, "max", 250000.0));
    //         NORMAL_RANGES.put("inclination", Map.of("min", 10.0, "max", 170.0));
    //         NORMAL_RANGES.put("range", Map.of("min", 150.0, "max", 4500.0));
        
    //         // Check each sensor value against its normal range and create alerts if necessary
    //         checkAndCreateAlert(id, ShipSystem.THERMAL_SYSTEM, "Cabin Temperature" , latestSensorData.getCabinTemperature(), NORMAL_RANGES.get("cabinTemperature"));
    //         checkAndCreateAlert(id, ShipSystem.LIFE_SUPPORT, "Cabin Pressure", latestSensorData.getCabinPressure(), NORMAL_RANGES.get("cabinPressure"));
    //         checkAndCreateAlert(id, ShipSystem.LIFE_SUPPORT, "CO2 Level", latestSensorData.getCo2Level(), NORMAL_RANGES.get("co2Level"));
    //         checkAndCreateAlert(id, ShipSystem.LIFE_SUPPORT, "PPO2 Level", latestSensorData.getPpo2Level(), NORMAL_RANGES.get("ppo2Level"));
    //         checkAndCreateAlert(id, ShipSystem.THERMAL_SYSTEM, "Internal Temperature", latestSensorData.getIntTemperature(), NORMAL_RANGES.get("intTemperature"));
    //         checkAndCreateAlert(id, ShipSystem.SURROUNDINGS, "External Temperature", latestSensorData.getExtTemperature(), NORMAL_RANGES.get("extTemperature"));
    //         checkAndCreateAlert(id, ShipSystem.LIFE_SUPPORT, "Humidity", latestSensorData.getHumidity(), NORMAL_RANGES.get("humidity"));
    //         checkAndCreateAlert(id, ShipSystem.POWER_SYSTEM, "Battery", latestSensorData.getBattery(), NORMAL_RANGES.get("battery"));
    //         checkAndCreateAlert(id, ShipSystem.NAVIGATION_SYSTEM, "Velocity", latestSensorData.getVelocity(), NORMAL_RANGES.get("velocity"));
    //         checkAndCreateAlert(id, ShipSystem.NAVIGATION_SYSTEM, "Altitude", latestSensorData.getAltitude(), NORMAL_RANGES.get("altitude"));
    //         checkAndCreateAlert(id, ShipSystem.NAVIGATION_SYSTEM, "Apogee", latestSensorData.getApogee(), NORMAL_RANGES.get("apogee"));
    //         checkAndCreateAlert(id, ShipSystem.NAVIGATION_SYSTEM, "Perigee", latestSensorData.getPerigee(), NORMAL_RANGES.get("perigee"));
    //         checkAndCreateAlert(id, ShipSystem.NAVIGATION_SYSTEM, "Inclination", latestSensorData.getInclination(), NORMAL_RANGES.get("inclination"));
    //         checkAndCreateAlert(id, ShipSystem.NAVIGATION_SYSTEM, "Range", latestSensorData.getRange(), NORMAL_RANGES.get("range"));
    //     }
    // }

    // // Helper function to check if a value is outside the allowed range and create an alert
    // private void checkAndCreateAlert(Long spaceshipId, ShipSystem shipSystem, String sensor ,double value, Map<String, Double> range) {
    //     double min = range.get("min");
    //     double max = range.get("max");

    //     //check the priority by how far the value is from the normal range, using the percentage of the range
    //     double percentage = (value - min) / (max - min);
    //     Priority priority;
    //     if (percentage < 0.25) {
    //         priority = Priority.LOW;
    //     } else if (percentage < 0.5) {
    //         priority = Priority.MEDIUM;
    //     } else {
    //         priority = Priority.HIGH;
    //     }
        
    //     // If the value is outside the range, create an alert
    //     if (value < min) {
    //         createAlert(spaceshipId, priority, "TO BE FIXED", shipSystem, sensor + " is below the normal range, should be above " + min);
    //     } else if (value > max) {
    //         createAlert(spaceshipId, priority, "TO BE FIXED", shipSystem, sensor + " is above the normal range, should be below " + max);
    //     }

    //     //after 60 seconds, stabilize the value and emit an alert that the value is stable
    //     // try {
    //     //     Thread.sleep(10000);
    //     // } catch (InterruptedException e) {
    //     //     e.printStackTrace();
    //     // } finally {
    //     //     stabilizeValue(spaceshipId, shipSystem, sensor, value, range);
    //     // }

    // }

    // // Helper function to create an alert
    // private void createAlert(Long spaceshipId, Priority priority, String status, ShipSystem shipSystem, String cause) {
    //     Alert alert = new Alert();
    //     alert.setSpaceship(getSpaceshipById(spaceshipId));
    //     alert.setPriority(priority);
    //     alert.setStatus(status);
    //     alert.setShipSystem(shipSystem);
    //     alert.setCause(cause);
    //     alert.setTimestamp(LocalDateTime.now());
    //     alert.setResolved(false);
    //     alertRepository.save(alert);  // Save the alert to the repository
    // }

    public Alert createAlert(Long spaceshipId, Alert alert) {
        Spaceship spaceship = getSpaceshipById(spaceshipId);
        alert.setSpaceship(spaceship);
        return alertRepository.save(alert);
    }
        
    // //stabilize the value of the sensor data and emit an alert that the value is stable
    // private void stabilizeValue(Long spaceshipId, ShipSystem shipSystem, String sensor, double value, Map<String, Double> range) {
    //     Priority priority = Priority.FIXED;

    //     //set the value to a random value within the normal range
    //     double min = range.get("min");
    //     double max = range.get("max");
    //     double stabilizedValue = Math.random() * (max - min) + min;

    //     //create an alert that the value is stable
    //     createAlert(spaceshipId, priority, "FIXED", shipSystem, sensor + " is now stable at " + stabilizedValue);
    // }

    public List<Alert> getAlerts(Long id) {
        Spaceship spaceship = getSpaceshipById(id);
        return spaceship.getAlerts();
    }

    public List<SpaceshipSensorData> getSpaceshipSensorDataByTimeFrame(Long id, LocalDateTime start,
            LocalDateTime end) {

        // FIrst get all the sensor data from the spaceship
        List<SpaceshipSensorData> sensorData = getSpaceshipSensorDataBySpaceshipId(id);

        // Then filter the data by the time frame
        return sensorData.stream()
                .filter(data -> !data.getTimestamp().isBefore(start) && !data.getTimestamp().isAfter(end))
                .collect(Collectors.toList());

    }

}
