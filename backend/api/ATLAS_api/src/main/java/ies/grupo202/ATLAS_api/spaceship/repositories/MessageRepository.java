package ies.grupo202.ATLAS_api.spaceship.repositories;

import ies.grupo202.ATLAS_api.spaceship.entities.Message;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MessageRepository extends JpaRepository<Message, Long> {
    // Define custom queries here if needed
    // Should it be defined like this??
    @Query("SELECT m FROM Message m WHERE m.message LIKE %:substring%")
    List<Message> findByMessageContaining(@Param("substring") String substring);

    @Query("SELECT m FROM Message m WHERE m.sender = :sender")
    List<Message> findBySender(@Param("sender") String sender);
}
