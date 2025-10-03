package com.ticketing.system.service.mapper;

import com.ticketing.system.repository.model.TicketEntity;
import org.mapstruct.Mapper;
import com.ticketing.system.web.model.TicketDTO;
import org.mapstruct.factory.Mappers;

@Mapper
public interface TicketMapper {
     TicketMapper INSTANCE = Mappers.getMapper(TicketMapper.class);
     TicketDTO map(TicketEntity entity);
     TicketEntity mapEntity(TicketDTO dto);
}
