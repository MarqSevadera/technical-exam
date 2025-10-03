package com.ticketing.system.repository.model;

import com.ticketing.system.repository.model.Status;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@Entity
public class TicketEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String issue;
    private Long customerId;
    private String agentId;
    @Enumerated(EnumType.STRING)
    private Status status;
    private LocalDate dueDate;
    private int priority; // 1-5
    private LocalDateTime completedAt;
}
