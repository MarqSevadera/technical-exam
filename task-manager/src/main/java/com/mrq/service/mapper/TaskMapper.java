package com.mrq.service.mapper;

import org.springframework.stereotype.Component;
import com.mrq.web.model.TaskDTO;
import com.mrq.repository.model.TaskEntity;

@Component
public class TaskMapper {

    public TaskDTO map(TaskEntity entity) {
        if (entity == null) {
            return null;
        }

        TaskDTO dto = new TaskDTO();
        dto.setId(entity.getId());
        dto.setTitle(entity.getTitle());
        dto.setDescription(entity.getDescription());
        dto.setCategory(entity.getCategory());
        dto.setDueDate(entity.getDueDate());
        dto.setCompleted(entity.isCompleted());
        dto.setPriority(entity.getPriority());

        return dto;
    }

    public TaskEntity mapEntity(TaskDTO dto) {
        if (dto == null) {
            return null;
        }

        TaskEntity entity = new TaskEntity();
        entity.setId(dto.getId());
        entity.setTitle(dto.getTitle());
        entity.setDescription(dto.getDescription());
        entity.setCategory(dto.getCategory());
        entity.setDueDate(dto.getDueDate());
        entity.setCompleted(dto.isCompleted());
        entity.setPriority(dto.getPriority());

        return entity;
    }
}
