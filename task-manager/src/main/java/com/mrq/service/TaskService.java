package com.mrq.service;

import com.mrq.service.mapper.TaskMapper;
import com.mrq.web.model.TaskDTO;
import com.mrq.repository.model.TaskEntity;
import com.mrq.repository.TaskRepository;
import com.mrq.service.exception.TaskNotFoundException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.PageImpl;

import jakarta.annotation.PostConstruct;

import java.time.LocalDate;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.HashMap;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import java.util.stream.Collectors;
import java.util.stream.Stream;

@Service
@RequiredArgsConstructor
@Slf4j
public class TaskService {
    private final TaskRepository taskRepository;
    private final ScheduledExecutorService scheduler;

    private static final Map<String, Comparator<TaskDTO>> COMPARATORS;

    static {
        COMPARATORS = new HashMap<>();
        COMPARATORS.put("priority", Comparator.comparing(TaskDTO::getPriority));
        COMPARATORS.put("dueDate", Comparator.comparing(TaskDTO::getDueDate));
        COMPARATORS.put("category", Comparator.comparing(TaskDTO::getCategory));
    }

    public TaskDTO getTask(Long id) {
        return taskRepository.findById(id)
                .map(TaskMapper.INSTANCE::map)
                .orElseThrow(() -> new TaskNotFoundException(id));
    }



    public Page<TaskDTO> getTasksFilteredSortedPaged(LocalDate startDate, LocalDate endDate, String sortBy, String order, Pageable pageable) {
        Comparator<TaskDTO> comparator = COMPARATORS.getOrDefault(sortBy, COMPARATORS.get("priority"));
        if ("desc".equalsIgnoreCase(order)) {
            comparator = comparator.reversed();
        }
        Stream<TaskDTO> stream = taskRepository.findAll().stream()
                .map(TaskMapper.INSTANCE::map)
                .filter(t -> (startDate == null || !t.getDueDate().isBefore(startDate)))
                .filter(t -> (endDate == null || !t.getDueDate().isAfter(endDate)));
        List<TaskDTO> sorted = stream.sorted(comparator).collect(Collectors.toList());
        int start = (int) pageable.getOffset();
        int end = Math.min((start + pageable.getPageSize()), sorted.size());
        List<TaskDTO> pageContent = (start <= end) ? sorted.subList(start, end) : List.of();
        return new PageImpl<>(pageContent, pageable, sorted.size());
    }

    @Transactional
    public TaskDTO updateTask(TaskDTO task) {
        TaskEntity existing = taskRepository.findById(task.getId())
                .orElseThrow(() -> new TaskNotFoundException(task.getId()));
        existing.setTitle(task.getTitle());
        existing.setDescription(task.getDescription());
        existing.setPriority(task.getPriority());
        existing.setDueDate(task.getDueDate());
        existing.setCategory(task.getCategory());
        existing.setCompleted(task.isCompleted());
        TaskEntity saved = taskRepository.save(existing);
        return TaskMapper.INSTANCE.map(saved);
    }

    @Transactional
    public TaskDTO createTask(TaskDTO dto) {
        TaskEntity taskEntity = TaskMapper.INSTANCE.mapEntity(dto);
        taskEntity = taskRepository.save(taskEntity);
        return TaskMapper.INSTANCE.map(taskEntity);
    }

    public void deleteTask(Long id) {
        taskRepository.deleteById(id);
    }

    public void startReminders() {
        scheduler.scheduleAtFixedRate(this::sendReminders, 0, 1, TimeUnit.MINUTES);
    }

    private void sendReminders() {
        List<TaskEntity> dueTasks = taskRepository.findAll().stream()
                .filter(t -> t.getDueDate() != null && t.getDueDate().isBefore(LocalDate.now()) && !t.isCompleted())
                .toList();
        for (TaskEntity task : dueTasks) {
            log.info("Reminder: Task '{}' is due!", task.getTitle());
        }
    }

    @PostConstruct
    public void init() {
        startReminders();
    }
}
