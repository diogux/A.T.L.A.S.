package ies.grupo202.ATLAS_api.astronaut.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import ies.grupo202.ATLAS_api.astronaut.entities.VitalSigns;

public interface VitalSignsRepository extends JpaRepository<VitalSigns, Long> {   
    
}
