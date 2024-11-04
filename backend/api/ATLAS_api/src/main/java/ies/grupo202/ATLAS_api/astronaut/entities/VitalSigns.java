package ies.grupo202.ATLAS_api.astronaut.entities;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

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

    @OneToOne(mappedBy = "vitalSigns", fetch = FetchType.EAGER)
    @JoinColumn(name = "astronaut_id")
    private Long astronautId;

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
