package ies.grupo202.ATLAS_api.spaceship.services;

import ies.grupo202.ATLAS_api.spaceship.entities.MessageLog;
import ies.grupo202.ATLAS_api.spaceship.repositories.MessageLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MessageLogService {

    private final MessageLogRepository messageLogRepository;

    @Autowired
    public MessageLogService(MessageLogRepository messageLogRepository) {
        this.messageLogRepository = messageLogRepository;
    }

    public MessageLog createMessageLog(MessageLog messageLog) {
        return messageLogRepository.save(messageLog);
    }

    public MessageLog getMessageLogById(Long id) {
        return messageLogRepository.findById(id).orElse(null);
    }

    public List<MessageLog> getAllMessageLogs() {
        return messageLogRepository.findAll();
    }

    public void deleteMessageLog(Long id) {
        messageLogRepository.deleteById(id);
    }
}
