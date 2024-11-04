package ies.grupo202.ATLAS_api.astronaut.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import ies.grupo202.ATLAS_api.astronaut.entities.Astronaut;
import ies.grupo202.ATLAS_api.astronaut.entities.VitalSigns;
import ies.grupo202.ATLAS_api.astronaut.repositories.AstronautRepository;

@Service
public class AstronautService {

    private final AstronautRepository astronautRepository;

    @Autowired
    public AstronautService(AstronautRepository astronautRepository) {
        this.astronautRepository = astronautRepository;
    }

    public Astronaut getAstronautById(Long id) {
        return astronautRepository.findById(id).orElse(null);
    }

    public List<Astronaut> getAllAstronauts() {
        return astronautRepository.findAll();
    }

    public Astronaut createAstronaut(Astronaut astronaut) {
        return astronautRepository.save(astronaut);
    }

    public VitalSigns getVitalSignsById(Long id) {
        return getAstronautById(id).getVitalSigns();
    }

    public VitalSigns updateVitalSigns(Long id, VitalSigns vitalSigns) {
        Astronaut astronaut = getAstronautById(id);
        if (astronaut == null) {
            return null;
        }
        astronaut.setVitalSigns(vitalSigns);
        astronautRepository.save(astronaut);
        return vitalSigns;
    }

    // public double getHeartRate(Long id) {
    //     return getVitalSignsById(id).getHeartRate();
    // }

    // public double getBloodPressure(Long id) {
    //     return getVitalSignsById(id).getBloodPressure();
    // }

    // public double getBodyTemperature(Long id) {
    //     return getVitalSignsById(id).getBodyTemperature();
    // }

    // public double getOxygenLevel(Long id) {
    //     return getVitalSignsById(id).getOxygenLevel();
    // }
    
}
