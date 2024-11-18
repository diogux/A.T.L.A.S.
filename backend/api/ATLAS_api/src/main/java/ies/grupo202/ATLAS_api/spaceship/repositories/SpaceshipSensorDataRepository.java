package ies.grupo202.ATLAS_api.spaceship.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import ies.grupo202.ATLAS_api.spaceship.entities.SpaceshipSensorData;

import java.time.LocalDateTime;
import java.util.List;

public interface SpaceshipSensorDataRepository extends JpaRepository<SpaceshipSensorData, Long> {
    List<SpaceshipSensorData> findBySpaceshipIdAndTimestampBetween(Long spaceshipId, LocalDateTime start, LocalDateTime end);
}