package ies.grupo202.ATLAS_api.astronaut.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;


import ies.grupo202.ATLAS_api.astronaut.entities.Astronaut;
import ies.grupo202.ATLAS_api.astronaut.entities.VitalSigns;
import ies.grupo202.ATLAS_api.astronaut.services.AstronautService;
import java.util.List;
import org.springframework.web.bind.annotation.CrossOrigin;


@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/astronaut")
public class AstronautController {
    private AstronautService astronautService;

    @Autowired
    public AstronautController(AstronautService astronautService) {
        this.astronautService = astronautService;
    }

    //-------------------Astronaut Endpoints-------------------
    
    @Operation(summary = "Get an astronaut by id")
    @ApiResponse(responseCode = "200", description = "Astronaut found")
    @ApiResponse(responseCode = "404", description = "Astronaut not found")
    @GetMapping("/astronaut/{id}")
    public ResponseEntity<Astronaut> getAstronautById(Long id) {
        Astronaut astronaut = astronautService.getAstronautById(id);
        return astronaut != null ? ResponseEntity.ok(astronaut) : ResponseEntity.badRequest().build();
    }

    @Operation(summary = "Get all astronauts")
    @ApiResponse(responseCode = "200", description = "Astronauts found")
    @ApiResponse(responseCode = "404", description = "Astronauts not found")
    @GetMapping("/astronauts")
    public ResponseEntity<List<Astronaut>> getAllAstronauts() {
        List<Astronaut> astronauts = astronautService.getAllAstronauts();
        return astronauts != null ? ResponseEntity.ok(astronauts) : ResponseEntity.badRequest().build();
    }
    
    @Operation(summary = "Create a new astronaut")
    @ApiResponse(responseCode = "201", description = "Astronaut created")
    @ApiResponse(responseCode = "400", description = "Invalid input")
    @PostMapping("/astronaut")
    public ResponseEntity<Astronaut> createAstronaut(@RequestBody Astronaut astronaut) {
        Astronaut newAstronaut = astronautService.createAstronaut(astronaut);
        return newAstronaut != null ? ResponseEntity.ok(newAstronaut) : ResponseEntity.badRequest().build();
    }


    //-------------------VitalSigns Endpoints-------------------

    @Operation(summary = "Get vital signs by id")
    @ApiResponse(responseCode = "200", description = "Vital signs found")
    @ApiResponse(responseCode = "404", description = "Vital signs not found")
    @GetMapping("/vitalSigns/{id}")
    public ResponseEntity<VitalSigns> getVitalSignsById(Long id) {
        VitalSigns vitalSigns = astronautService.getVitalSignsById(id);
        return vitalSigns != null ? ResponseEntity.ok(vitalSigns) : ResponseEntity.badRequest().build();
    }

    @Operation(summary = "Create new vital signs")
    @ApiResponse(responseCode = "201", description = "Vital signs created")
    @ApiResponse(responseCode = "400", description = "Invalid input")
    @PostMapping("/vitalSigns/{id}")
    public ResponseEntity<VitalSigns> updateVitalSigns(Long id, VitalSigns vitalSigns) {
        Astronaut astronaut = astronautService.getAstronautById(id);
        if (astronaut == null) {
            return ResponseEntity.badRequest().build();
        }
        astronaut.setVitalSigns(vitalSigns);
        return ResponseEntity.ok(astronautService.getVitalSignsById(id));
    }

    // @GetMapping("/heartRate/{id}")
    // public ResponseEntity<Double> getHeartRate(Long id) {
    //     double heartRate = astronautService.getHeartRate(id);
    //     return heartRate > 0 ? ResponseEntity.ok(heartRate) : ResponseEntity.badRequest().build();
    // }

    // @GetMapping("/bloodPressure/{id}")
    // public ResponseEntity<Double> getbloodPressure(Long id) {
    //     double bloodPressure = astronautService.getBloodPressure(id);
    //     return bloodPressure > 0 ? ResponseEntity.ok(bloodPressure) : ResponseEntity.badRequest().build();
    // }

    // @GetMapping("/bodyTemperature/{id}")
    // public ResponseEntity<Double> getBodyTemperature(Long id) {
    //     double bodyTemperature = astronautService.getBodyTemperature(id);
    //     return bodyTemperature > 0 ? ResponseEntity.ok(bodyTemperature) : ResponseEntity.badRequest().build();
    // }

    // @GetMapping("/oxygenLevel/{id}")
    // public ResponseEntity<Double> getOxygenLevel(Long id) {
    //     double oxygenLevel = astronautService.getOxygenLevel(id);
    //     return oxygenLevel > 0 ? ResponseEntity.ok(oxygenLevel) : ResponseEntity.badRequest().build();
    // }

}
