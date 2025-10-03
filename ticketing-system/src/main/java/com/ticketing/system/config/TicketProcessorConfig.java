package com.ticketing.system.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

@Configuration
public class TicketProcessorConfig {
    @Bean
    public ExecutorService ticketProcessingPool() {
        // Pool size can be made configurable if needed
        return Executors.newFixedThreadPool(5);
    }
}

