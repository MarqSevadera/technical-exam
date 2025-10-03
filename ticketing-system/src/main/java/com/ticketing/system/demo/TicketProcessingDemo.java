package com.ticketing.system.demo;

import com.ticketing.system.service.TicketProcessor;
import com.ticketing.system.web.model.TicketDTO;
import com.ticketing.system.repository.model.Status;
import java.time.LocalDate;
import java.util.concurrent.*;

public class TicketProcessingDemo {
    public static void main(String[] args) throws InterruptedException {
        int numThreads = 3;
        PriorityBlockingQueue<TicketDTO> queue = new PriorityBlockingQueue<>();
        ExecutorService executor = Executors.newFixedThreadPool(numThreads);

        // Create and add tickets with varying priorities
        for (int i = 1; i <= 6; i++) {
            TicketDTO ticket = new TicketDTO();
            ticket.setId((long) i);
            ticket.setIssue("Issue " + i);
            ticket.setCustomerId(100L + i);
            ticket.setStatus(Status.OPEN);
            ticket.setDueDate(LocalDate.now().plusDays(i));
            ticket.setPriority((i % 5) + 1); // Priorities 1-5
            queue.add(ticket);
        }

        // Submit tasks to process tickets based on priority
        for (int i = 0; i < 6; i++) {
            final long agentId = i + 1; // Unique agentId for each thread
            executor.submit(() -> {
                try {
                    TicketDTO ticket = queue.take();
                    new TicketProcessor(ticket, agentId).run();
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                }
            });
        }

        executor.shutdown();
        executor.awaitTermination(1, TimeUnit.MINUTES);
        System.out.println("All tickets processed.");
    }
}
