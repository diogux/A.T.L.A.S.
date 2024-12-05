package ies.grupo202.ATLAS_api.astronaut.services;

import java.util.List;
import java.util.Optional;

//import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import ies.grupo202.ATLAS_api.astronaut.entities.Astronaut;
import ies.grupo202.ATLAS_api.astronaut.entities.VitalSigns;
import ies.grupo202.ATLAS_api.astronaut.entities.Enums.Role;
import ies.grupo202.ATLAS_api.astronaut.repositories.AstronautRepository;
import ies.grupo202.ATLAS_api.astronaut.repositories.VitalSignsRepository;
import ies.grupo202.ATLAS_api.spaceship.entities.Spaceship;
import ies.grupo202.ATLAS_api.spaceship.entities.SpaceshipSensorData;
import lombok.AllArgsConstructor;
import jakarta.annotation.PostConstruct;

@Service
@AllArgsConstructor
public class AstronautService {

    private AstronautRepository astronautRepository;
    private VitalSignsRepository vitalSignsRepository;




    @PostConstruct
    public void init() {
        createDefaultAstronauts();
    }
    
    public void createDefaultAstronauts(){
        if (astronautRepository.count() == 0) {
            Astronaut astronaut = new Astronaut();
            astronaut.setName("Melon Usk");
            astronaut.setRole(Role.COMMANDER);
            astronautRepository.save(astronaut);

            Astronaut astronaut2 = new Astronaut();
            astronaut2.setName("Mona Luiza");
            astronaut2.setRole(Role.PILOT);
            astronautRepository.save(astronaut2);

            Astronaut astronaut3 = new Astronaut();
            astronaut3.setName("Hugh Jass");
            astronaut3.setRole(Role.DOCTOR);
            astronautRepository.save(astronaut3);

            Astronaut astronaut4 = new Astronaut();
            astronaut4.setName("Mike Litoris");
            astronaut4.setRole(Role.ENGINEER);
            astronautRepository.save(astronaut4);

            Astronaut astronaut5 = new Astronaut();
            astronaut5.setName("Ben Dover");
            astronaut5.setRole(Role.SCIENTIST);
            astronautRepository.save(astronaut5);
        }



            
    }




    public Astronaut getAstronautById(Long id) {
        return astronautRepository.findById(id).get();
    }

    public List<Astronaut> getAllAstronauts() {
        return astronautRepository.findAll();
    }

    public Astronaut createAstronaut(Astronaut astronaut) {
        return astronautRepository.save(astronaut);
    }

    public Astronaut updateSpaceship(Astronaut astronaut) {
        return astronautRepository.save(astronaut);
    }

    public void deleteAstronaut(Long id) {
        astronautRepository.deleteById(id);
    }

    public VitalSigns getVitalSignsById(Long id) {
        Optional<VitalSigns> vitalSigns = vitalSignsRepository.findById(id);
        return vitalSigns.get();    
    }

    public VitalSigns createVitalSigns(Long id, VitalSigns vitalSigns) {
        Astronaut astronaut = getAstronautById(id);
        vitalSigns.setAstronaut(astronaut);
        return vitalSignsRepository.save(vitalSigns);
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
    
}
