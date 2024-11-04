package ies.grupo202.ATLAS_api.spaceship.services;

import lombok.AllArgsConstructor;

import ies.grupo202.ATLAS_api.spaceship.entities.Spaceship;
import ies.grupo202.ATLAS_api.spaceship.entities.SpaceshipSensorData;
import ies.grupo202.ATLAS_api.spaceship.repositories.SpaceshipRepository;
import ies.grupo202.ATLAS_api.spaceship.repositories.SpaceshipSensorDataRepository;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;


@Service
@AllArgsConstructor
public class SpaceshipService {

    private SpaceshipRepository spaceshipRepository;
    private SpaceshipSensorDataRepository spaceshipSensorDataRepository;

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

    public void deleteAllSpaceshipSensorData() {
        spaceshipSensorDataRepository.deleteAll();
    }

}
