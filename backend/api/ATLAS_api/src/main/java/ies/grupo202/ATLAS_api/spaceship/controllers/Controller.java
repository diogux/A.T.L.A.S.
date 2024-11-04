package ies.grupo202.ATLAS_api.spaceship.controllers;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import ies.grupo202.ATLAS_api.spaceship.entities.Spaceship;
import ies.grupo202.ATLAS_api.spaceship.services.SpaceshipService;
import lombok.AllArgsConstructor;

import org.springframework.http.HttpStatus;

import java.util.List;


@RestController
@AllArgsConstructor
@RequestMapping("api/v1/spaceship")
public class Controller {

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
    
}
