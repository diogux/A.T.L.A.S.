package ies.grupo202.ATLAS_api.astronaut.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import ies.grupo202.ATLAS_api.astronaut.entity.VitalSigns;

public interface VitalSignsRepository extends JpaRepository<VitalSigns, Long> {   
    
}
