# task-manager

Spring Boot backend for Personal Task Manager.

## Features
- REST API for tasks
- CRUD operations (Create, Read, Update, Delete)
- Filtering and sorting tasks by date range, priority, dueDate, or category
- Scheduled reminders for due tasks (WebSocket notifications to frontend)
- Automatic timestamp management for created/updated tasks
- Validation for request bodies

## How to run
1. Make sure you have Java 17+ and Maven installed.
2. Run: `./mvnw spring-boot:run` (or `mvn spring-boot:run`)

## Endpoints
- `GET /api/tasks` - Retrieve tasks (supports optional filtering and sorting via query params)
- `GET /api/tasks/{id}` - Get a single task by ID
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/{id}` - Update a task
- `DELETE /api/tasks/{id}` - Delete a task
- WebSocket: `/ws` endpoint, subscribe to `/topic/reminders` for real-time reminders

## Filtering & Sorting Example
```
GET /api/tasks?startDate=2025-10-01T00:00:00&endDate=2025-10-31T23:59:59&sortBy=priority
```

## WebSocket Reminders
- The backend sends real-time reminders to `/topic/reminders` when a task is due.
- The frontend should connect to `/ws` and subscribe to `/topic/reminders` to receive notifications.

## Validation
- All request bodies are validated for required fields and value constraints.

## Tech Stack
- Java 17
- Spring Boot
- Spring Data JPA
- H2 Database (in-memory)
- Spring WebSocket
- MapStruct
- Lombok
