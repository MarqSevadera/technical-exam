package com.ticketing.system.service;

import com.ticketing.system.repository.TicketRepository;
import com.ticketing.system.repository.model.Status;
import com.ticketing.system.repository.model.TicketEntity;
import com.ticketing.system.service.exception.InvalidStatusTransitionException;
import com.ticketing.system.service.exception.TicketNotFoundException;
import com.ticketing.system.service.mapper.TicketMapper;
import com.ticketing.system.web.model.TicketDTO;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ExecutorService;
import java.util.stream.Collectors;
import java.util.stream.Stream;

@Service
@RequiredArgsConstructor
@Slf4j
public class TicketService {
    private final TicketRepository ticketRepository;
    private final ExecutorService ticketProcessingPool;

    private static final Map<String, Comparator<TicketDTO>> COMPARATORS;

    static {
        COMPARATORS = new HashMap<>();
        COMPARATORS.put("priority", Comparator.comparing(TicketDTO::getPriority));
        COMPARATORS.put("dueDate", Comparator.comparing(TicketDTO::getDueDate));
    }

    public TicketDTO getTicket(Long id) {
        return ticketRepository.findById(id)
                .map(TicketMapper.INSTANCE::map)
                .orElseThrow(() -> new TicketNotFoundException(id));
    }

    public Page<TicketDTO> getTicketsFilteredSortedPaged(LocalDate startDate, LocalDate endDate, String sortBy, String order, Pageable pageable) {
        Comparator<TicketDTO> comparator = COMPARATORS.getOrDefault(sortBy, COMPARATORS.get("priority"));
        if ("desc".equalsIgnoreCase(order)) {
            comparator = comparator.reversed();
        }
        Stream<TicketDTO> stream = ticketRepository.findAll().stream()
                .map(TicketMapper.INSTANCE::map)
                .filter(t -> (startDate == null || !t.getDueDate().isBefore(startDate)))
                .filter(t -> (endDate == null || !t.getDueDate().isAfter(endDate)));
        List<TicketDTO> sorted = stream.sorted(comparator).collect(Collectors.toList());
        int start = (int) pageable.getOffset();
        int end = Math.min((start + pageable.getPageSize()), sorted.size());
        List<TicketDTO> pageContent = (start <= end) ? sorted.subList(start, end) : List.of();
        return new PageImpl<>(pageContent, pageable, sorted.size());
    }

    @Transactional
    public TicketDTO updateTicket(TicketDTO ticket) {
        TicketEntity existing = ticketRepository.findById(ticket.getId())
                .orElseThrow(() -> new TicketNotFoundException(ticket.getId()));

        // Store original status to check for changes
        Status originalStatus = existing.getStatus();

        // Update the allowed fields
        existing.setIssue(ticket.getIssue());
        existing.setPriority(ticket.getPriority());
        existing.setDueDate(ticket.getDueDate());

        // Handle status changes
        boolean statusChanged = ticket.getStatus() != originalStatus;
        boolean changedToOpen = false;

        if (statusChanged) {
            existing.setStatus(ticket.getStatus());

            // If status is changed to OPEN, reset agentId and resubmit for processing
            if (ticket.getStatus() == Status.OPEN) {
                existing.setAgentId(null);
                existing.setCompletedAt(null);
                changedToOpen = true;
                log.info("Ticket {} status changed to OPEN, agentId reset, will be resubmitted for processing", ticket.getId());
            }
        }

        TicketEntity saved = ticketRepository.save(existing);

        // Resubmit ticket for processing if status was changed to OPEN
        if (changedToOpen) {
            submitTicketForProcessing(saved.getId(), saved.getPriority());
        }

        return TicketMapper.INSTANCE.map(saved);
    }

    @Transactional
    public TicketDTO createTicket(TicketDTO dto) {
        TicketEntity ticketEntity = TicketMapper.INSTANCE.mapEntity(dto);
        ticketEntity.setStatus(Status.OPEN); // Always set status to OPEN on creation
        ticketEntity = ticketRepository.save(ticketEntity);

        // Submit to processing pool with priority
        submitTicketForProcessing(ticketEntity.getId(), ticketEntity.getPriority());

        return TicketMapper.INSTANCE.map(ticketEntity);
    }

    /**
     * Creates a priority task and submits it to the processing pool
     * @param ticketId The ID of the ticket to process
     * @param priority The priority of the ticket (1 = highest priority)
     */
    private void submitTicketForProcessing(Long ticketId, Integer priority) {
        log.info("Submitting ticket {} for processing with priority {}", ticketId, priority);
        PriorityTask priorityTask = new PriorityTask(ticketId, priority, () -> processTicket(ticketId));
        ticketProcessingPool.execute(priorityTask);
    }

    private void processTicket(Long ticketId) {
        try {
            // Initial load and status update
            TicketEntity ticket = ticketRepository.findById(ticketId).orElse(null);
            if (ticket == null) {
                log.info("Ticket {} not found, skipping processing", ticketId);
                return;
            }

            // Set to IN_PROGRESS and assign agentId
            ticket.setStatus(Status.IN_PROGRESS);
            String agentId = "Agent-" + Thread.currentThread().getId();
            ticket.setAgentId(agentId);
            ticketRepository.save(ticket);
            log.info("Ticket {} set to IN_PROGRESS by {}", ticketId, agentId);

            // Simulate processing
            Thread.sleep(60000); // 1 minute

            // Re-check if ticket still exists and is still in progress
            ticket = ticketRepository.findById(ticketId).orElse(null);
            if (ticket == null) {
                log.info("Ticket {} was deleted during processing, skipping completion", ticketId);
                return;
            }

            // Exit if ticket status was changed back to OPEN (or any other status)
            if (ticket.getStatus() != Status.IN_PROGRESS) {
                log.info("Ticket {} status changed to {} during processing, agent {} will drop the task",
                        ticketId, ticket.getStatus(), agentId);
                return;
            }

            // Only update if ticket still exists and is still in progress
            ticket.setStatus(Status.RESOLVED);
            ticket.setCompletedAt(LocalDateTime.now());
            ticketRepository.save(ticket);
            log.info("Ticket {} set to RESOLVED by {} at {}", ticketId, agentId, ticket.getCompletedAt());
        } catch (Exception e) {
            log.error("Error processing ticket {}: {}", ticketId, e.getMessage());
        }
    }

    public void deleteTicket(Long id) {
        ticketRepository.deleteById(id);
    }

}
