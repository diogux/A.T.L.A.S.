package ies.grupo202.ATLAS_api.astronaut.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import ies.grupo202.ATLAS_api.astronaut.entity.Astronaut;
import ies.grupo202.ATLAS_api.astronaut.entity.VitalSigns;

public interface AstronautRepository extends JpaRepository<Astronaut, Long> {   
    @Query("SELECT vs FROM VitalSigns vs WHERE vs.astronaut.id = :id")
    VitalSigns getVitalSignsById(@Param("id") Long id);
}
