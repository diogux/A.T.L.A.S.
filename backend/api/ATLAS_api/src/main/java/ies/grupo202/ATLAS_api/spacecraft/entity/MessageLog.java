package ies.grupo202.ATLAS_api.spacecraft.entity;

import jakarta.persistence.*;
import java.util.List;

@Entity
public class MessageLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToMany(cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JoinColumn(name = "message_log_id")
    private List<Message> messages;

    private Long periodicity;

    @ElementCollection
    private List<Long> responseTimeArray;

    public MessageLog() {
    }

    public MessageLog(List<Message> messages, Long periodicity, List<Long> responseTimeArray) {
        this.messages = messages;
        this.periodicity = periodicity;
        this.responseTimeArray = responseTimeArray;
    }

    public Long getId() {
        return id;
    }

    public List<Message> getMessages() {
        return messages;
    }

    public void setMessages(List<Message> messages) {
        this.messages = messages;
    }

    public Long getPeriodicity() {
        return periodicity;
    }

    public void setPeriodicity(Long periodicity) {
        this.periodicity = periodicity;
    }

    public List<Long> getResponseTimeArray() {
        return responseTimeArray;
    }

    public void setResponseTimeArray(List<Long> responseTimeArray) {
        this.responseTimeArray = responseTimeArray;
    }
}
