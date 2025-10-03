package com.ticketing.system.service.mapper;

import com.ticketing.system.repository.model.TicketEntity;
import com.ticketing.system.web.model.TicketDTO;
import org.springframework.stereotype.Component;

@Component
public class TicketMapper {

    public TicketDTO map(TicketEntity entity) {
        if (entity == null) {
            return null;
        }

        TicketDTO dto = new TicketDTO();
        dto.setId(entity.getId());
        dto.setIssue(entity.getIssue());
        dto.setCustomerId(entity.getCustomerId());
        dto.setStatus(entity.getStatus());
        dto.setDueDate(entity.getDueDate());
        dto.setPriority(entity.getPriority());
        dto.setAgentId(entity.getAgentId());
        dto.setCompletedAt(entity.getCompletedAt());

        return dto;
    }

    public TicketEntity mapEntity(TicketDTO dto) {
        if (dto == null) {
            return null;
        }

        TicketEntity entity = new TicketEntity();
        entity.setId(dto.getId());
        entity.setIssue(dto.getIssue());
        entity.setCustomerId(dto.getCustomerId());
        entity.setStatus(dto.getStatus());
        entity.setDueDate(dto.getDueDate());
        entity.setPriority(dto.getPriority());
        entity.setAgentId(dto.getAgentId());
        entity.setCompletedAt(dto.getCompletedAt());

        return entity;
    }
}
