package ies.grupo202.ATLAS_api.kafka.Consumers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;
import org.springframework.messaging.simp.SimpMessagingTemplate;
// import ies.grupo202.ATLAS_api.spaceship.services.MessageService;
import ies.grupo202.ATLAS_api.kafka.Entities.Message;

// import java.util.List;
// import java.time.LocalDateTime;

@Service
public class MessageConsumer {

    // @Autowired
    // private MessageService spaceshipService;

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    @KafkaListener(topics = "messages", groupId = "ATLAS", properties = "spring.json.value.default.type=ies.grupo202.ATLAS_api.kafka.Entities.Message")
    public void consume(Message message) {
        // Emit system message to WebSocket topic
        System.out.println("Consumed message: " + message);
        messagingTemplate.convertAndSend("/topic/messages", message);

        // TODO: Should an alert be sent if a system message has a below threshold
        // reponseTime?
        // Extract message ID, astronaut ID, message content and timestamp
        // Long messageLogId = Long.valueOf(message.getMesssageLog_id());
        // Long astronautId = Long.valueOf(message.getAstronaut_id());
        // String messageContent = message.getMessage();
        // LocalDateTime timestamp = message.getTimestamp();

    }
}