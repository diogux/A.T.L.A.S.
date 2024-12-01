package ies.grupo202.ATLAS_api.kafka.Consumers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cglib.core.Local;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;
// import org.springframework.messaging.simp.SimpMessagingTemplate;
import ies.grupo202.ATLAS_api.spaceship.services.SpaceshipService;
import ies.grupo202.ATLAS_api.kafka.Entities.SensorData;
import ies.grupo202.ATLAS_api.spaceship.entities.SpaceshipSensorData;
import java.util.List;
import java.time.LocalDateTime;
import ies.grupo202.ATLAS_api.kafka.Entities.VitalSignsMsg;


@Service
public class VitalSignsConsumer {

    // @Autowired
    // private SpaceshipService spaceshipService;

    // @Autowired
    // private SimpMessagingTemplate messagingTemplate;

    @KafkaListener(topics = "vital-signs", groupId = "ATLAS", properties = "spring.json.value.default.type=ies.grupo202.ATLAS_api.kafka.Entities.VitalSignsMsg")
    public void consume(VitalSignsMsg data) {
        // Quote savedQuote = quoteService.createQuoteByMessage(quote.getMovie_id(), quote.getQuote());
        // messagingTemplate.convertAndSend("/topic/quotes", quote);
        // Long id = Long.valueOf(data.getSpaceship_id());
        // List<Double> values = data.getDoubles();
        // LocalDateTime timestamp = data.getTimestamp();
        // SpaceshipSensorData sensorData = spaceshipService.createSensorDataByMessage(id, values, timestamp);
        System.out.println(data); // Just for debug
    }
}


