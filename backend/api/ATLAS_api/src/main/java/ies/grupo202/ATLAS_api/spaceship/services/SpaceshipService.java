package ies.grupo202.ATLAS_api.spaceship.services;

import lombok.AllArgsConstructor;
import ies.grupo202.ATLAS_api.spaceship.entities.Alert;
import ies.grupo202.ATLAS_api.spaceship.entities.Spaceship;
import ies.grupo202.ATLAS_api.spaceship.entities.SpaceshipSensorData;
import ies.grupo202.ATLAS_api.spaceship.repositories.SpaceshipRepository;
import ies.grupo202.ATLAS_api.spaceship.repositories.AlertRepository;
import ies.grupo202.ATLAS_api.spaceship.repositories.SpaceshipSensorDataRepository;
import jakarta.annotation.PostConstruct;

import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.ArrayList;
import java.util.Optional;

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

    public Alert createAlert(Long id, Alert alert) {
        Spaceship spaceship = getSpaceshipById(id);
        alert.setSpaceship(spaceship);
        return alertRepository.save(alert);
    }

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
