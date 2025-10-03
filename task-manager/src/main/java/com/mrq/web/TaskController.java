package com.mrq.web;

import com.mrq.web.model.TaskDTO;
import com.mrq.web.model.TaskListResponse;
import com.mrq.service.TaskService;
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
@RequestMapping("/api/tasks")
@Validated
@RequiredArgsConstructor
public class TaskController {
    private final TaskService taskService;

    @Operation(summary = "Retrieve tasks", description = "Get all tasks, optionally filtered by date range and sorted by priority, dueDate, or category. Supports pagination and ordering.")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "List of tasks returned",
            content = @Content(mediaType = "application/json",
                schema = @Schema(implementation = TaskListResponse.class)))
    })
    @GetMapping
    public ResponseEntity<TaskListResponse> getTasks(
        @Parameter(description = "Start date for filtering (yyyy-MM-dd)") @RequestParam(required = false) String startDate,
        @Parameter(description = "End date for filtering (yyyy-MM-dd)") @RequestParam(required = false) String endDate,
        @Parameter(description = "Sort by field: priority, dueDate, or category", example = "priority") @RequestParam(defaultValue = "priority") String sortBy,
        @Parameter(description = "Order: asc or desc", example = "asc") @RequestParam(defaultValue = "asc") String order,
        @Parameter(description = "Page number (0-based)") @RequestParam(defaultValue = "0") int page,
        @Parameter(description = "Page size") @RequestParam(defaultValue = "5") int size
    ) {
        LocalDate start = startDate != null ? LocalDate.parse(startDate) : null;
        LocalDate end = endDate != null ? LocalDate.parse(endDate) : null;
        Pageable pageable = PageRequest.of(page, size);
        Page<TaskDTO> tasksPage = taskService.getTasksFilteredSortedPaged(start, end, sortBy, order, pageable);
        int totalPages = tasksPage.getTotalPages();
        TaskListResponse response = new TaskListResponse(
            tasksPage.getContent(),
            tasksPage.getTotalElements(),
            tasksPage.getNumber(),
            totalPages
        );
        return ResponseEntity.ok(response);
    }

    @Operation(summary = "Get a single task", description = "Retrieve a task by its ID.")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Task found",
            content = @Content(mediaType = "application/json",
                schema = @Schema(implementation = TaskDTO.class))),
        @ApiResponse(responseCode = "404", description = "Task not found")
    })
    @GetMapping("/{id}")
    public ResponseEntity<TaskDTO> getTask(@Parameter(description = "Task ID") @PathVariable Long id) {
        TaskDTO task = taskService.getTask(id);
        return ResponseEntity.ok(task);
    }

    @Operation(summary = "Create a new task", description = "Create a new task with title, priority, dueDate, and category.")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "201", description = "Task created",
            content = @Content(mediaType = "application/json",
                schema = @Schema(implementation = TaskDTO.class))),
        @ApiResponse(responseCode = "400", description = "Validation error")
    })
    @PostMapping
    public ResponseEntity<TaskDTO> createTask(@io.swagger.v3.oas.annotations.parameters.RequestBody(
        description = "Task to create",
        required = true,
        content = @Content(schema = @Schema(implementation = TaskDTO.class)))
        @RequestBody @Valid TaskDTO taskDTO) {
        TaskDTO created = taskService.createTask(taskDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @Operation(summary = "Update a task", description = "Update an existing task by ID.")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Task updated",
            content = @Content(mediaType = "application/json",
                schema = @Schema(implementation = TaskDTO.class))),
        @ApiResponse(responseCode = "400", description = "Validation error"),
        @ApiResponse(responseCode = "404", description = "Task not found")
    })
    @PutMapping("/{id}")
    public ResponseEntity<TaskDTO> updateTask(
        @Parameter(description = "Task ID") @PathVariable Long id,
        @io.swagger.v3.oas.annotations.parameters.RequestBody(
            description = "Updated task",
            required = true,
            content = @Content(schema = @Schema(implementation = TaskDTO.class)))
        @RequestBody @Valid TaskDTO taskDTO) {
        taskDTO.setId(id);
        TaskDTO updated = taskService.updateTask(taskDTO);
        return ResponseEntity.ok(updated);
    }

    @Operation(summary = "Delete a task", description = "Delete a task by its ID.")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "204", description = "Task deleted"),
        @ApiResponse(responseCode = "404", description = "Task not found")
    })
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(@Parameter(description = "Task ID") @PathVariable Long id) {
        taskService.deleteTask(id);
        return ResponseEntity.noContent().build();
    }
}
