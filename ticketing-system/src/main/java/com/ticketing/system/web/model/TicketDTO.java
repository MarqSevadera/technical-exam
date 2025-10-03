package com.ticketing.system.web.model;

import lombok.*;
import java.time.LocalDate;
import java.time.LocalDateTime;
import jakarta.validation.constraints.*;
import io.swagger.v3.oas.annotations.media.Schema;
import com.ticketing.system.repository.model.Status;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class TicketDTO implements Comparable<TicketDTO> {
    @Schema(description = "Ticket ID", example = "1", accessMode = Schema.AccessMode.READ_ONLY)
    @Null(groups = Create.class, message = "ID must be null for creation")
    @NotNull(groups = Update.class, message = "ID is required for update")
    private Long id;

    @Schema(description = "Issue of the ticket", example = "Printer not working")
    @NotBlank(message = "Issue is required")
    @Size(max = 100, message = "Issue must be at most 100 characters")
    private String issue;

    @Schema(description = "Customer ID", example = "123")
    @NotNull(message = "Customer ID is required")
    private Long customerId;

    @Schema(description = "Status of the ticket", example = "OPEN")
    @NotNull(groups = Update.class, message = "Status is required")
    private Status status;

    @Schema(description = "Due date (yyyy-MM-dd)", example = "2025-10-10")
    @FutureOrPresent(message = "Due date must be in the present or future")
    private LocalDate dueDate;

    @Schema(description = "Priority of the ticket (1-5)", example = "3")
    @Min(value = 1, message = "Priority must be at least 1")
    @Max(value = 5, message = "Priority must be at most 5")
    private int priority; // 1-5

    @Schema(description = "Agent ID assigned to the ticket", example = "Agent-Thread-12", accessMode = Schema.AccessMode.READ_ONLY)
    private String agentId;

    @Schema(description = "Date and time when the ticket was completed", example = "2025-10-03T14:30:00", accessMode = Schema.AccessMode.READ_ONLY)
    private LocalDateTime completedAt;

    @Override
    public int compareTo(TicketDTO other) {
        // Lower priority value means higher priority
        return Integer.compare(this.priority, other.priority);
    }

    public interface Create {}
    public interface Update {}
}
