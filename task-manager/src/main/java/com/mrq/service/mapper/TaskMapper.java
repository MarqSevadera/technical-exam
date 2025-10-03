package com.mrq.service.mapper;

import org.mapstruct.Mapper;
import com.mrq.web.model.TaskDTO;
import com.mrq.repository.model.TaskEntity;
import org.mapstruct.factory.Mappers;

@Mapper
public interface TaskMapper {
     TaskMapper INSTANCE = Mappers.getMapper(TaskMapper.class);
     TaskDTO map(TaskEntity entity);
     TaskEntity mapEntity(TaskDTO dto);
}
