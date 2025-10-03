package com.mrq.web.model;

import lombok.*;
import java.time.LocalDate;
import jakarta.validation.constraints.*;
import io.swagger.v3.oas.annotations.media.Schema;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class TaskDTO {
    @Schema(description = "Task ID", example = "1", accessMode = Schema.AccessMode.READ_ONLY)
    @Null(groups = Create.class, message = "ID must be null for creation")
    @NotNull(groups = Update.class, message = "ID is required for update")
    private Long id;

    @Schema(description = "Title of the task", example = "Buy groceries")
    @NotBlank(message = "Title is required")
    @Size(max = 100, message = "Title must be at most 100 characters")
    private String title;

    @Schema(description = "Description of the task", example = "Milk, eggs, bread")
    @Size(max = 500, message = "Description must be at most 500 characters")
    private String description;

    @Schema(description = "Category of the task", example = "Personal")
    @NotBlank(message = "Category is required")
    @Size(max = 50, message = "Category must be at most 50 characters")
    private String category;

    @Schema(description = "Due date (yyyy-MM-dd)", example = "2025-10-10")
    @FutureOrPresent(message = "Due date must be in the present or future")
    private LocalDate dueDate;

    @Schema(description = "Whether the task is completed", example = "false")
    @AssertFalse(groups = Create.class, message = "Task cannot be completed on creation")
    private boolean completed;

    @Schema(description = "Priority of the task (1-5)", example = "3")
    @Min(value = 1, message = "Priority must be at least 1")
    @Max(value = 5, message = "Priority must be at most 5")
    private int priority; // 1-5

    public interface Create {}
    public interface Update {}
}
