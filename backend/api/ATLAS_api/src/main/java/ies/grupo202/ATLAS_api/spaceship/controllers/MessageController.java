package ies.grupo202.ATLAS_api.spaceship.controllers;

import ies.grupo202.ATLAS_api.spaceship.entities.Message;
import ies.grupo202.ATLAS_api.spaceship.entities.MessageLog;
import ies.grupo202.ATLAS_api.spaceship.services.MessageLogService;
import ies.grupo202.ATLAS_api.spaceship.services.MessageService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/v1/messages")
public class MessageController {

    private final MessageService messageService;
    private final MessageLogService messageLogService;

    @Autowired
    public MessageController(MessageService messageService, MessageLogService messageLogService) {
        this.messageService = messageService;
        this.messageLogService = messageLogService;
    }

    // ------------------- Message Endpoints -------------------

    @Operation(summary = "Create a new message")
    @ApiResponse(responseCode = "201", description = "Message created")
    @ApiResponse(responseCode = "400", description = "Invalid input")
    @PostMapping("{id}/message")
    public ResponseEntity<Message> createMessage(@PathVariable Long id,
            @RequestBody Message message) {
        Message createdMessage = messageService.createMessage(id, message);
        return new ResponseEntity<>(createdMessage, HttpStatus.CREATED);
    }

    @Operation(summary = "Get a message by id")
    @ApiResponse(responseCode = "200", description = "Message found")
    @ApiResponse(responseCode = "404", description = "Message not found")
    @GetMapping("/message/{id}")
    public ResponseEntity<Message> getMessageById(@PathVariable Long id) {
        Message message = messageService.getMessageById(id);
        if (message == null) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        } else {
            return new ResponseEntity<>(message, HttpStatus.OK);
        }
    }

    // @Operation(summary = "Get sensor data from a spaceship")
    // @ApiResponse(responseCode = "404", description = "Not found")
    // @GetMapping("{id}/sensor_data/")
    // public ResponseEntity<List<SpaceshipSensorData>>
    // getSensorDataById(@PathVariable Long id) {
    // List<SpaceshipSensorData> sensorData =
    // spaceshipService.getSpaceshipSensorDataBySpaceshipId(id);

    // if (sensorData.isEmpty()) {
    // return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    // } else {
    // return new ResponseEntity<>(sensorData, HttpStatus.OK);
    // }
    // }

    @Operation(summary = "Get all messages")
    @ApiResponse(responseCode = "200", description = "Messages found")
    @ApiResponse(responseCode = "404", description = "Messages not found")
    @GetMapping("/messages")
    public List<Message> getAllMessages() {
        return messageService.getAllMessages();
        // return new ResponseEntity<>(messages, HttpStatus.OK);
    }

    @Operation(summary = "Delete a message by id")
    @ApiResponse(responseCode = "204", description = "Message deleted")
    @ApiResponse(responseCode = "404", description = "Message not found")
    @DeleteMapping("/message/{id}")
    public ResponseEntity<Void> deleteMessage(@PathVariable Long id) {
        messageService.deleteMessage(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    @Operation(summary = "Get messages containing a substring", description = "Given a substring, return all messages containing it")
    @ApiResponse(responseCode = "200", description = "Messages found")
    @ApiResponse(responseCode = "404", description = "Messages not found")
    @GetMapping("/messages/search")
    public ResponseEntity<List<Message>> getMessagesContaining(@RequestParam String substring) {
        List<Message> messages = messageService.getMessagesContaining(substring);
        return new ResponseEntity<>(messages, HttpStatus.OK);
    }

    // @Operation(summary = "Get messages by sender", description = "Given a sender,
    // return all messages sent by it")
    // @ApiResponse(responseCode = "200", description = "Messages found")
    // @ApiResponse(responseCode = "404", description = "Messages not found")
    // @GetMapping("/messages/sender")
    // public ResponseEntity<List<Message>> getMessagesBySender(@RequestParam String
    // sender) {
    // List<Message> messages = messageService.getMessagesBySender(sender);
    // return new ResponseEntity<>(messages, HttpStatus.OK);
    // }

    // ------------------- MessageLog Endpoints -------------------

    @Operation(summary = "Create a new message log")
    @ApiResponse(responseCode = "201", description = "Message log created")
    @ApiResponse(responseCode = "400", description = "Invalid input")
    @PostMapping("{id}/log")
    public ResponseEntity<MessageLog> createMessageLog(@PathVariable Long id, @RequestBody MessageLog messageLog) {
        MessageLog createdLog = messageLogService.createMessageLog(id, messageLog);
        return new ResponseEntity<>(createdLog, HttpStatus.CREATED);
    }

    @Operation(summary = "Get a message log by id")
    @ApiResponse(responseCode = "200", description = "Message log found")
    @ApiResponse(responseCode = "404", description = "Message log not found")
    @GetMapping("/log/{id}")
    public ResponseEntity<MessageLog> getMessageLogById(@PathVariable Long id) {
        MessageLog messageLog = messageLogService.getMessageLogById(id);
        return messageLog != null ? new ResponseEntity<>(messageLog, HttpStatus.OK)
                : new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    @Operation(summary = "Get all message logs")
    @ApiResponse(responseCode = "200", description = "Message logs found")
    @ApiResponse(responseCode = "404", description = "Message logs not found")
    @GetMapping("/logs")
    public ResponseEntity<List<MessageLog>> getAllMessageLogs() {
        List<MessageLog> messageLogs = messageLogService.getAllMessageLogs();
        return new ResponseEntity<>(messageLogs, HttpStatus.OK);
    }

    @Operation(summary = "Delete a message log by id")
    @ApiResponse(responseCode = "200", description = "Message log deleted")
    @ApiResponse(responseCode = "404", description = "Message log not found")
    @DeleteMapping("/log/{id}")
    public ResponseEntity<Void> deleteMessageLog(@PathVariable Long id) {
        messageLogService.deleteMessageLog(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
