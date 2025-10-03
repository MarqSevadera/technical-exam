package com.ticketing.system.service.exception;

public class InvalidStatusTransitionException extends RuntimeException {
    public InvalidStatusTransitionException(Long ticketId, String currentStatus, String attemptedStatus) {
        super(String.format("Cannot change ticket %d status from %s to %s. Ticket is already %s.",
              ticketId, currentStatus, attemptedStatus, currentStatus));
    }
}
