package ies.grupo202.ATLAS_api.spaceship.entities;

import ies.grupo202.ATLAS_api.astronaut.entities.Astronaut;
import jakarta.persistence.*;
import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "messages")
public class Message {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // If the sender is null, the message is from the spaceship itself
    @ManyToOne
    @JoinColumn(name = "astronaut_id", nullable = true)
    private Astronaut sender;

    @Column(nullable = false)
    private String message;

    @Column(nullable = false)
    private LocalDateTime timestamp;
}
