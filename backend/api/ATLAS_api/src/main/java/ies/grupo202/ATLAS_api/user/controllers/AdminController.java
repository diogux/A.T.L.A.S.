package ies.grupo202.ATLAS_api.user.controllers;

import ies.grupo202.ATLAS_api.user.dtos.RegisterUserDto;
import ies.grupo202.ATLAS_api.user.entities.User;
import ies.grupo202.ATLAS_api.user.services.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;

import org.springframework.http.ResponseEntity;
//import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RequestMapping("/admins")
@RestController
public class AdminController {
    private final UserService userService;

    public AdminController(UserService userService) {
        this.userService = userService;
    }

    // @PostMapping
    // @PreAuthorize("hasRole('CEO')")
    // public ResponseEntity<User> createAdministrator(@RequestBody RegisterUserDto registerUserDto) {
    //     User createdAdmin = userService.createAdministrator(registerUserDto);

    //     return ResponseEntity.ok(createdAdmin);
    // }

    // Endpoint para criar um DIRECTOR - acessível somente por CEO
    @Operation(summary = "Create a new Director")
    @ApiResponse(responseCode = "200", description = "Director created successfully")
    @ApiResponse(responseCode = "400", description = "Invalid input")
    @PostMapping("/director")
    // @PreAuthorize("hasRole('CEO')")
    public ResponseEntity<User> createDirector(@RequestBody RegisterUserDto registerUserDto) {
        User createdDirector = userService.createDirector(registerUserDto);
        return ResponseEntity.ok(createdDirector);
    }

    // Endpoint para criar um ENGINEER - acessível somente por CEO
    @Operation(summary = "Create a new Engineer")
    @ApiResponse(responseCode = "200", description = "Engineer created successfully")
    @ApiResponse(responseCode = "400", description = "Invalid input")
    @PostMapping("/engineer")
    // @PreAuthorize("hasRole('CEO')")
    public ResponseEntity<User> createEngineer(@RequestBody RegisterUserDto registerUserDto) {
        User createdEngineer = userService.createEngineer(registerUserDto);
        return ResponseEntity.ok(createdEngineer);
    }
}
