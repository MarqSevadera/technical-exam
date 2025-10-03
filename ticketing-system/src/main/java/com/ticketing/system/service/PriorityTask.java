package com.ticketing.system.service;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor

public class PriorityTask implements Runnable, Comparable<PriorityTask> {
    @Getter
    private final Long ticketId;
    @Getter
    private final Integer priority;
    private final Runnable task;

    @Override
    public void run() {
        task.run();
    }

    @Override
    public int compareTo(PriorityTask other) {
        // Lower priority number = higher priority (1 is highest)
        return Integer.compare(this.priority, other.priority);
    }

}
