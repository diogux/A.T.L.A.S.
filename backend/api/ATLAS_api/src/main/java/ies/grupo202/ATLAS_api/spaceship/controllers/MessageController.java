package ies.grupo202.ATLAS_api.spaceship.controllers;

import ies.grupo202.ATLAS_api.spaceship.entities.Message;
import ies.grupo202.ATLAS_api.spaceship.entities.MessageLog;
import ies.grupo202.ATLAS_api.spaceship.services.MessageLogService;
import ies.grupo202.ATLAS_api.spaceship.services.MessageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/messages")
public class MessageController {

    private final MessageService messageService;
    private final MessageLogService messageLogService;

    @Autowired
    public MessageController(MessageService messageService, MessageLogService messageLogService) {
        this.messageService = messageService;
        this.messageLogService = messageLogService;
    }

    // ------------------- Message Endpoints -------------------

    @PostMapping("/message")
    public ResponseEntity<Message> createMessage(@RequestBody Message message) {
        Message createdMessage = messageService.createMessage(message);
        return new ResponseEntity<>(createdMessage, HttpStatus.CREATED);
    }

    @GetMapping("/message/{id}")
    public ResponseEntity<Message> getMessageById(@PathVariable Long id) {
        Message message = messageService.getMessageById(id);
        return message != null ? new ResponseEntity<>(message, HttpStatus.OK)
                : new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    @GetMapping("/messages")
    public ResponseEntity<List<Message>> getAllMessages() {
        List<Message> messages = messageService.getAllMessages();
        return new ResponseEntity<>(messages, HttpStatus.OK);
    }

    @DeleteMapping("/message/{id}")
    public ResponseEntity<Void> deleteMessage(@PathVariable Long id) {
        messageService.deleteMessage(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    // ------------------- MessageLog Endpoints -------------------

    @PostMapping("/log")
    public ResponseEntity<MessageLog> createMessageLog(@RequestBody MessageLog messageLog) {
        MessageLog createdLog = messageLogService.createMessageLog(messageLog);
        return new ResponseEntity<>(createdLog, HttpStatus.CREATED);
    }

    @GetMapping("/log/{id}")
    public ResponseEntity<MessageLog> getMessageLogById(@PathVariable Long id) {
        MessageLog messageLog = messageLogService.getMessageLogById(id);
        return messageLog != null ? new ResponseEntity<>(messageLog, HttpStatus.OK)
                : new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    @GetMapping("/logs")
    public ResponseEntity<List<MessageLog>> getAllMessageLogs() {
        List<MessageLog> messageLogs = messageLogService.getAllMessageLogs();
        return new ResponseEntity<>(messageLogs, HttpStatus.OK);
    }

    @DeleteMapping("/log/{id}")
    public ResponseEntity<Void> deleteMessageLog(@PathVariable Long id) {
        messageLogService.deleteMessageLog(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
