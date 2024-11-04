package ies.grupo202.ATLAS_api.spaceship.controllers;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import ies.grupo202.ATLAS_api.spaceship.entities.Spaceship;
import ies.grupo202.ATLAS_api.spaceship.entities.SpaceshipSensorData;
import ies.grupo202.ATLAS_api.spaceship.services.SpaceshipService;
import jakarta.websocket.server.PathParam;
import lombok.AllArgsConstructor;

import org.springframework.http.HttpStatus;

import java.util.List;


@RestController
@AllArgsConstructor
@RequestMapping("api/v1/spaceship")
public class SpaceshipController {

    private SpaceshipService spaceshipService;

    @GetMapping("/all")
    public List<Spaceship> getAllSpaceships() {
        return spaceshipService.getAllSpaceships();
    }

    @PostMapping("/add")
    public ResponseEntity<Spaceship> addSpaceship(@RequestBody Spaceship spaceship) {
        Spaceship saved_spaceship = spaceshipService.createSpaceship(spaceship);
        return new ResponseEntity<>(saved_spaceship, HttpStatus.CREATED);
    }

    @PostMapping("{id}/sensor_data")
    public ResponseEntity<SpaceshipSensorData> addSensorData(@PathVariable Long id, @RequestBody SpaceshipSensorData sensorData) {
        SpaceshipSensorData saved_sensorData = spaceshipService.createSpaceshipSensorData(id,sensorData);
        return new ResponseEntity<>(saved_sensorData, HttpStatus.CREATED);
    }

    

}

