package com.ticketing.system.web;

import com.ticketing.system.web.model.TicketDTO;
import com.ticketing.system.web.model.TicketListResponse;
import com.ticketing.system.service.TicketService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;

import java.time.LocalDate;


import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;


import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;


@RestController
@RequestMapping("/api/tickets")
@Validated
@RequiredArgsConstructor
public class TicketController {
    private final TicketService ticketService;

    @Operation(summary = "Retrieve tickets", description = "Get all tickets, optionally filtered by date range and sorted by priority or dueDate. Supports pagination and ordering.")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "List of tickets returned",
            content = @Content(mediaType = "application/json",
                schema = @Schema(implementation = TicketListResponse.class)))
    })
    @GetMapping
    public ResponseEntity<TicketListResponse> getTickets(
        @Parameter(description = "Start date for filtering (yyyy-MM-dd)") @RequestParam(required = false) String startDate,
        @Parameter(description = "End date for filtering (yyyy-MM-dd)") @RequestParam(required = false) String endDate,
        @Parameter(description = "Sort by field: priority or dueDate", example = "priority") @RequestParam(defaultValue = "priority") String sortBy,
        @Parameter(description = "Order: asc or desc", example = "asc") @RequestParam(defaultValue = "asc") String order,
        @Parameter(description = "Page number (0-based)") @RequestParam(defaultValue = "0") int page,
        @Parameter(description = "Page size") @RequestParam(defaultValue = "5") int size
    ) {
        LocalDate start = startDate != null ? LocalDate.parse(startDate) : null;
        LocalDate end = endDate != null ? LocalDate.parse(endDate) : null;
        Pageable pageable = PageRequest.of(page, size);
        Page<TicketDTO> ticketsPage = ticketService.getTicketsFilteredSortedPaged(start, end, sortBy, order, pageable);
        int totalPages = ticketsPage.getTotalPages();
        TicketListResponse response = new TicketListResponse(
            ticketsPage.getContent(),
            ticketsPage.getTotalElements(),
            ticketsPage.getNumber(),
            totalPages
        );
        return ResponseEntity.ok(response);
    }

    @Operation(summary = "Get a single ticket", description = "Retrieve a ticket by its ID.")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Ticket found",
            content = @Content(mediaType = "application/json",
                schema = @Schema(implementation = TicketDTO.class))),
        @ApiResponse(responseCode = "404", description = "Ticket not found")
    })
    @GetMapping("/{id}")
    public ResponseEntity<TicketDTO> getTicket(@Parameter(description = "Ticket ID") @PathVariable Long id) {
        TicketDTO ticket = ticketService.getTicket(id);
        return ResponseEntity.ok(ticket);
    }

    @Operation(summary = "Create a new ticket", description = "Create a new ticket with issue, customerId, status, dueDate, and priority.")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "201", description = "Ticket created",
            content = @Content(mediaType = "application/json",
                schema = @Schema(implementation = TicketDTO.class))),
        @ApiResponse(responseCode = "400", description = "Validation error")
    })
    @PostMapping
    public ResponseEntity<TicketDTO> createTicket(@io.swagger.v3.oas.annotations.parameters.RequestBody(
        description = "Ticket to create",
        required = true,
        content = @Content(schema = @Schema(implementation = TicketDTO.class)))
        @RequestBody @Valid TicketDTO ticketDTO) {
        TicketDTO created = ticketService.createTicket(ticketDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @Operation(summary = "Update a ticket", description = "Update an existing ticket by ID. Only issue, customerId, status, dueDate, and priority can be updated.")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Ticket updated",
            content = @Content(mediaType = "application/json",
                schema = @Schema(implementation = TicketDTO.class))),
        @ApiResponse(responseCode = "400", description = "Validation error"),
        @ApiResponse(responseCode = "404", description = "Ticket not found")
    })
    @PutMapping("/{id}")
    public ResponseEntity<TicketDTO> updateTicket(
        @Parameter(description = "Ticket ID") @PathVariable Long id,
        @io.swagger.v3.oas.annotations.parameters.RequestBody(
            description = "Updated ticket",
            required = true,
            content = @Content(schema = @Schema(implementation = TicketDTO.class)))
        @RequestBody @Valid TicketDTO ticketDTO) {
        ticketDTO.setId(id);
        TicketDTO updated = ticketService.updateTicket(ticketDTO);
        return ResponseEntity.ok(updated);
    }

    @Operation(summary = "Delete a ticket", description = "Delete a ticket by its ID.")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "204", description = "Ticket deleted"),
        @ApiResponse(responseCode = "404", description = "Ticket not found")
    })
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTicket(@Parameter(description = "Ticket ID") @PathVariable Long id) {
        ticketService.deleteTicket(id);
        return ResponseEntity.noContent().build();
    }
}
