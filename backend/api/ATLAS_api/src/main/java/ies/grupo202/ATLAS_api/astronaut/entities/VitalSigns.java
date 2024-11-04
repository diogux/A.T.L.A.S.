package ies.grupo202.ATLAS_api.astronaut.entities;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonBackReference;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "vital_signs")
@Entity
public class VitalSigns {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id; //is this necessary? can the foreign key be used instead?

    @ManyToOne(optional = false, fetch = FetchType.EAGER) // Not sure if lazy is correct
    @JoinColumn(name = "astronaut_id",referencedColumnName = "id" ,nullable = false)
    @JsonBackReference
    private Astronaut astronaut;

    @Column(nullable = false)
    private Double heartRate;

    @Column(nullable = false)
    private Double bloodPressure;

    @Column(nullable = false)
    private Double bodyTemperature;

    @Column(nullable = false)
    private Double oxygenLevel;

    @Column(nullable = false)
    private LocalDateTime lastUpdate;
}
