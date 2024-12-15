package ies.grupo202.ATLAS_api.spaceship.services;

import ies.grupo202.ATLAS_api.spaceship.entities.Message;
import ies.grupo202.ATLAS_api.spaceship.entities.MessageLog;
import ies.grupo202.ATLAS_api.spaceship.repositories.MessageLogRepository;
import ies.grupo202.ATLAS_api.spaceship.repositories.MessageRepository;
import lombok.AllArgsConstructor;
import ies.grupo202.ATLAS_api.kafka.Entities.MessageMsg;

import org.springframework.stereotype.Service;
import ies.grupo202.ATLAS_api.astronaut.services.AstronautService;

import java.util.List;

@Service
@AllArgsConstructor
public class MessageService {

    private MessageRepository messageRepository;
    private MessageLogRepository messageLogRepository;
    private AstronautService astronautService;

    public Message createMessage(Long messageLog_id, Message message) {
        MessageLog messageLog = getMessageLogById(messageLog_id);
        message.setMessageLog(messageLog);
        return messageRepository.save(message);
    }

    // Create a msg entity from a producer-sent message
    public Message createMessageByMessage(MessageMsg messageMsg) {
        Message message = new Message();
        message.setMessageLog(getMessageLogById((long) messageMsg.getMessageLog_id()));
        System.out.println("MessageLog: " + message.getMessageLog());
        System.out.println("Message sender: " + messageMsg.getSender_id());
        if (messageMsg.getSender_id() != 0) {
            message.setSender(astronautService.getAstronautById((long) messageMsg.getSender_id()));
        } else {
            message.setSender(null);
        }
        message.setMessage(messageMsg.getMessage());
        message.setTimestamp(messageMsg.getTimestamp());
        System.out.println("Message created: " + message);
        return messageRepository.save(message);
    }

    public MessageLog getMessageLogById(Long id) {
        return messageLogRepository.findById(id).orElse(null);
    }

    public Message getMessageById(Long id) {
        return messageRepository.findById(id).orElse(null);
    }

    public Message getLatestMessageByMessageLogId(Long id) {
        return messageRepository.findTopByMessageLog_IdOrderByIdDesc(id);
    }

    public List<Message> getMessagesByMessageLogId(Long id) {
        return messageRepository.findByMessageLog_Id(id);
    }

    public void deleteMessage(Long id) {
        messageRepository.deleteById(id);
    }

    public List<Message> getMessagesContaining(String substring) {
        return messageRepository.findByMessageContaining(substring);
    }

    public List<Message> getMessagesBySenderName(String senderName) {
        return messageRepository.findBySender_Name(senderName);
    }

}
