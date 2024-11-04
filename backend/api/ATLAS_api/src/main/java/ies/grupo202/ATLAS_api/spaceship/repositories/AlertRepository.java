package ies.grupo202.ATLAS_api.spaceship.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import ies.grupo202.ATLAS_api.spaceship.entity.Alert;

public interface AlertRepository extends JpaRepository<Alert, Long> {
}