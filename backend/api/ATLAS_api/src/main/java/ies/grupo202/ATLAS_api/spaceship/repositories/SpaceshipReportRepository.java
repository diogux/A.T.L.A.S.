package ies.grupo202.ATLAS_api.spaceship.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import ies.grupo202.ATLAS_api.spaceship.entity.SpaceshipReport;

public interface SpaceshipReportRepository extends JpaRepository<SpaceshipReport, Long> {
}