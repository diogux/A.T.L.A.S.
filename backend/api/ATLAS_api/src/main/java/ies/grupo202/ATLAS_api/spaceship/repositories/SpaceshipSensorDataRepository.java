package ies.grupo202.ATLAS_api.spaceship.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import ies.grupo202.ATLAS_api.spaceship.entities.SpaceshipSensorData;

public interface SpaceshipSensorDataRepository extends JpaRepository<SpaceshipSensorData, Long> {
}