package ies.grupo202.ATLAS_api.spacecraft.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

import ies.grupo202.ATLAS_api.astronaut.entity.Astronaut;

@Entity
public class Message {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "astronaut_id", nullable = false)
    private Astronaut sender;

    private String message;

    private LocalDateTime timestamp;

    public Message() {
    }

    public Message(Astronaut sender, String message, LocalDateTime timestamp) {
        this.sender = sender;
        this.message = message;
        this.timestamp = timestamp;
    }

    public Long getId() {
        return id;
    }

    public Astronaut getSender() {
        return sender;
    }

    public void setSender(Astronaut sender) {
        this.sender = sender;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }
}
