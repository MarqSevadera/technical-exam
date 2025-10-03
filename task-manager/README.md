# task-manager

Spring Boot backend for Personal Task Manager.

## Features
- REST API for tasks
- CRUD operations (Create, Read, Update, Delete)
- Automatic timestamp management for created/updated tasks
- Validation for request bodies

## How to run
1. Make sure you have Java 17+ and Maven installed.
2. Install dependencies: `./mvnw install` (or `mvn install`)
3. Run the application: `./mvnw spring-boot:run` (or `mvn spring-boot:run`)

## Endpoints
- `GET /api/tasks` - Retrieve all tasks
- `GET /api/tasks/{id}` - Get a single task by ID
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/{id}` - Update a task
- `DELETE /api/tasks/{id}` - Delete a task

## Tech Stack
- Java 17
- Spring Boot
- Spring Data JPA
- H2 Database (in-memory)
- Maven
