package com.ticketing.system.repository;

import com.ticketing.system.repository.model.TicketEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface TicketRepository extends JpaRepository<TicketEntity, Long> {
    List<TicketEntity> findByDueDateBetween(LocalDate start, LocalDate end);
}
