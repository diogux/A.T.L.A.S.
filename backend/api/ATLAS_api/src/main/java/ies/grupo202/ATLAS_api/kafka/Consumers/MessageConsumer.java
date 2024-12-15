package ies.grupo202.ATLAS_api.kafka.Consumers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import ies.grupo202.ATLAS_api.spaceship.services.MessageService;
import ies.grupo202.ATLAS_api.kafka.Entities.MessageMsg;

@Service
public class MessageConsumer {

    @Autowired
    private MessageService spaceshipService;

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    @KafkaListener(topics = "messages", groupId = "ATLAS", properties = "spring.json.value.default.type=ies.grupo202.ATLAS_api.kafka.Entities.MessageMsg")
    public void consume(MessageMsg message) {
        // Emit system message to WebSocket topic
        System.out.println("Consumed message: " + message);
        messagingTemplate.convertAndSend("/topic/messages", message);

        // Save message
        spaceshipService.createMessageByMessage(message);

        // TODO: Alert should be sent if a system message has a longer reponse time than
        // expected

    }
}