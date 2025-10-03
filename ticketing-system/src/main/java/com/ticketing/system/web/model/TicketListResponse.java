package com.ticketing.system.web.model;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

import java.util.List;

@Data
@Schema(description = "Paginated response for tickets")
public class TicketListResponse {
    @Schema(description = "List of tickets for the current page")
    private List<TicketDTO> data;
    @Schema(description = "Total number of tickets", example = "100")
    private long size;
    @Schema(description = "Current page number (0-based)", example = "0")
    private int page;
    @Schema(description = "Total number of pages", example = "10")
    private int totalPages;

    public TicketListResponse(List<TicketDTO> data, long size, int page, int totalPages) {
        this.data = data;
        this.size = size;
        this.page = page;
        this.totalPages = totalPages;
    }
}
