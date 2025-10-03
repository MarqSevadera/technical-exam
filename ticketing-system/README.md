# ticketing-system

Spring Boot backend for Ticketing System.

## Features

- REST API for ticket management
- CRUD operations (Create, Read, Update, Delete)
- Paginated ticket listing with filtering capabilities
- Ticket priority and status management
- Automatic timestamp management for created/updated tickets
- Request validation and global exception handling
- H2 in-memory database for development
- Swagger/OpenAPI documentation
- Thread pool configuration for concurrent operations

## How to run

1. Make sure you have Java 17+ and Maven installed.
2. Install dependencies: `mvn install (or ./mvnw install)`
3. Run the application: `mvn spring-boot:run (or ./mvnw spring-boot-run)`
4. Access H2 console at: `http://localhost:8080/h2-console`
   - JDBC URL: `jdbc:h2:mem:ticketdb`
   - Username: `sa`
   - Password: (leave empty)

## API Documentation

Once the application is running, access the Swagger UI at:

- `http://localhost:8080/swagger-ui.html`

## Endpoints

- `GET /api/tickets` - Retrieve paginated list of tickets with optional filtering
- `GET /api/tickets/{id}` - Get a single ticket by ID
- `POST /api/tickets` - Create a new ticket
- `PUT /api/tickets/{id}` - Update an existing ticket
- `DELETE /api/tickets/{id}` - Delete a ticket

### Query Parameters for GET /api/tickets

- `page` - Page number (default: 0)
- `size` - Page size (default: 10)
- `status` - Filter by ticket status
- `priority` - Filter by ticket priority
- `dueDate` - Filter by due date

## Tech Stack

- Java 17
- Spring Boot 3.2.5
- Spring Data JPA
- Spring Boot Validation
- H2 Database (in-memory)
- Lombok
- SpringDoc OpenAPI (Swagger)
- Maven

## Configuration

The application uses the following default configuration:

- Database: H2 in-memory database
- Thread pool size: 5 threads
- JPA: Hibernate with auto DDL update

## Development Notes

- The application uses Lombok annotations to reduce boilerplate code
- Global exception handling is implemented for consistent error responses
- Thread pool configuration allows for concurrent ticket processing
- Request validation ensures data integrity
