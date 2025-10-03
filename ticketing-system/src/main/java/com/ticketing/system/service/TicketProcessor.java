package com.ticketing.system.service;

import com.ticketing.system.web.model.TicketDTO;
import com.ticketing.system.repository.model.Status;


public class TicketProcessor implements Runnable {
    private final TicketDTO ticket;
    private final Long agentId;

    public TicketProcessor(TicketDTO ticket, Long agentId) {
        this.ticket = ticket;
        this.agentId = agentId;
    }

    @Override
    public void run() {
        synchronized (ticket) {
            ticket.setAgentId(agentId);
            System.out.println("Agent " + agentId + " (" + Thread.currentThread().getName() + ") processing ticket ID: " + ticket.getId() + ", Priority: " + ticket.getPriority());
            ticket.setStatus(Status.IN_PROGRESS);
            System.out.println("Ticket ID: " + ticket.getId() + " assigned to agent " + agentId + " and set to IN_PROGRESS");
            try {
                Thread.sleep(30000); // Simulate processing for 30 seconds
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
            ticket.setStatus(Status.RESOLVED);
            System.out.println("Ticket ID: " + ticket.getId() + " resolved by agent " + agentId);
        }
    }
}
