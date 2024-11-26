package ies.grupo202.ATLAS_api.spaceship.services;

import ies.grupo202.ATLAS_api.spaceship.entities.Message;
import ies.grupo202.ATLAS_api.spaceship.entities.MessageLog;
import ies.grupo202.ATLAS_api.spaceship.repositories.MessageLogRepository;
import ies.grupo202.ATLAS_api.spaceship.repositories.MessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MessageService {

    private MessageRepository messageRepository;
    private MessageLogRepository messageLogRepository;

    @Autowired
    public MessageService(MessageRepository messageRepository, MessageLogRepository messageLogRepository) {
        this.messageRepository = messageRepository;
        this.messageLogRepository = messageLogRepository;
    }

    public Message createMessage(Long messageLog_id, Message message) {
        MessageLog messageLog = getMessageLogById(messageLog_id);
        message.setMessageLog(messageLog);
        return messageRepository.save(message);
    }

    public MessageLog getMessageLogById(Long id) {
        return messageLogRepository.findById(id).orElse(null);
    }

    public Message getMessageById(Long id) {
        return messageRepository.findById(id).orElse(null);
    }

    public List<Message> getAllMessages() {
        return messageRepository.findAll();
    }

    public void deleteMessage(Long id) {
        messageRepository.deleteById(id);
    }

    public List<Message> getMessagesContaining(String substring) {
        return messageRepository.findByMessageContaining(substring);
    }

    public List<Message> getMessagesBySender(String sender) {
        return messageRepository.findBySender(sender);
    }
}
