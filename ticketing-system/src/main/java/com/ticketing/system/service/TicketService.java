package com.ticketing.system.service;

import com.ticketing.system.repository.model.TicketEntity;
import com.ticketing.system.service.mapper.TicketMapper;
import com.ticketing.system.web.model.TicketDTO;
import com.ticketing.system.repository.TicketRepository;
import com.ticketing.system.service.exception.TicketNotFoundException;
import com.ticketing.system.repository.model.Status;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.PageImpl;

import jakarta.annotation.PostConstruct;

import java.time.LocalDate;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.HashMap;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.Executors;
import java.util.concurrent.ExecutorService;
import java.util.stream.Collectors;
import java.util.stream.Stream;

@Service
@RequiredArgsConstructor
@Slf4j
public class TicketService {
    private final TicketRepository ticketRepository;
    private final ScheduledExecutorService scheduler;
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
        existing.setIssue(ticket.getIssue());
        existing.setPriority(ticket.getPriority());
        existing.setDueDate(ticket.getDueDate());
        TicketEntity saved = ticketRepository.save(existing);
        return TicketMapper.INSTANCE.map(saved);
    }

    @Transactional
    public TicketDTO createTicket(TicketDTO dto) {
        TicketEntity ticketEntity = TicketMapper.INSTANCE.mapEntity(dto);
        ticketEntity.setStatus(Status.OPEN); // Always set status to OPEN on creation
        ticketEntity = ticketRepository.save(ticketEntity);
        Long ticketId = ticketEntity.getId();
        // Submit to processing pool
        ticketProcessingPool.submit(() -> processTicket(ticketId));
        return TicketMapper.INSTANCE.map(ticketEntity);
    }

    private void processTicket(Long ticketId) {
        try {
            TicketEntity ticket = ticketRepository.findById(ticketId).orElse(null);
            if (ticket == null) return;
            // Set to IN_PROGRESS and assign agentId
            ticket.setStatus(Status.IN_PROGRESS);
            String agentId = "Agent-" + Thread.currentThread().getName();
            ticket.setAgentId(agentId);
            ticketRepository.save(ticket);
            log.info("Ticket {} set to IN_PROGRESS by {}", ticketId, agentId);
            // Simulate processing
            Thread.sleep(60000); // 1 minute
            // Set to RESOLVED
            ticket.setStatus(Status.RESOLVED);
            ticketRepository.save(ticket);
            log.info("Ticket {} set to RESOLVED by {}", ticketId, agentId);
        } catch (Exception e) {
            log.error("Error processing ticket {}: {}", ticketId, e.getMessage());
        }
    }

    public void deleteTicket(Long id) {
        ticketRepository.deleteById(id);
    }

}
