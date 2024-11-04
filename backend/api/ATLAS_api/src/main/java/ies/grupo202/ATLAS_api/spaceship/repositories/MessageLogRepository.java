package ies.grupo202.ATLAS_api.spaceship.repositories;

import ies.grupo202.ATLAS_api.spaceship.entities.MessageLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MessageLogRepository extends JpaRepository<MessageLog, Long> {
    // Define custom queries here if needed
}
