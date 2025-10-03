# Technical Exam - Full-Stack Applications Monorepo

This monorepo contains two full-stack applications built with Spring Boot backends and React frontends. Both applications demonstrate modern web development practices with comprehensive CRUD operations, responsive UI designs, and robust API architectures.

## 📁 Project Structure

```
technical-exam/
├── task-manager/              # Personal Task Management Backend
├── task-manager-ui/           # Personal Task Management Frontend
├── ticketing-system/          # Ticketing System Backend
├── ticketing-system-ui/       # Ticketing System Frontend
└── README.md                  # This file
```

## 🚀 Applications Overview

### 1. Personal Task Manager

A comprehensive task management system for personal productivity.

**Backend (`task-manager/`):**

- Spring Boot REST API with full CRUD operations
- H2 in-memory database for development
- Automatic timestamp management
- Input validation and error handling

**Frontend (`task-manager-ui/`):**

- Modern React application with Material-UI
- Interactive calendar view for task visualization
- Task categorization with color-coded chips
- Priority management (1-5 levels)
- Responsive design for desktop and mobile

### 2. Ticketing System

An advanced ticketing system for customer support and issue tracking.

**Backend (`ticketing-system/`):**

- Spring Boot REST API with advanced features
- Paginated listing with filtering capabilities
- Swagger/OpenAPI documentation
- Thread pool configuration for concurrent operations
- H2 in-memory database with console access

**Frontend (`ticketing-system-ui/`):**

- React application with Material-UI components
- Calendar view for ticket visualization
- Advanced data grid for ticket management
- Filter bar with multiple criteria
- Confirmation dialogs and snackbar notifications

## 🛠️ Tech Stack

### Backend Technologies

- **Java 17** - Programming language
- **Spring Boot 3.2.5** - Application framework
- **Spring Data JPA** - Data access layer
- **Spring Boot Validation** - Input validation
- **H2 Database** - In-memory database for development
- **Swagger/OpenAPI** - API documentation (ticketing-system)
- **Lombok** - Code generation
- **Maven** - Build tool

### Frontend Technologies

- **React 18** - UI library
- **JavaScript** - Programming language
- **Material-UI** - UI component library
- **Vite** - Build tool and development server
- **ESLint** - Code linting
- **CSS3** - Styling

## 🚦 Quick Start

### Prerequisites

- **Java 17+** (for backend applications)
- **Node.js 20+** (for frontend applications)
- **Maven** (for backend build management)

### Running the Task Manager Application

1. **Start the backend:**

   ```bash
   cd task-manager
   ./mvnw install
   ./mvnw spring-boot:run
   ```

   Backend runs on `http://localhost:8080`

2. **Start the frontend:**
   ```bash
   cd task-manager-ui
   npm install
   npm run dev
   ```
   Frontend runs on `http://localhost:3000`

### Running the Ticketing System

1. **Start the backend:**

   ```bash
   cd ticketing-system
   ./mvnw install
   ./mvnw spring-boot:run
   ```

   Backend runs on `http://localhost:8080`

   - H2 Console: `http://localhost:8080/h2-console`
   - Swagger UI: `http://localhost:8080/swagger-ui.html`

2. **Start the frontend:**
   ```bash
   cd ticketing-system-ui
   npm install
   npm run dev
   ```
   Frontend runs on `http://localhost:3000`

## 📚 API Endpoints

### Task Manager API

- `GET /api/tasks` - Retrieve all tasks
- `GET /api/tasks/{id}` - Get a single task by ID
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/{id}` - Update a task
- `DELETE /api/tasks/{id}` - Delete a task

### Ticketing System API

- `GET /api/tickets` - Retrieve paginated list of tickets with filtering
- `GET /api/tickets/{id}` - Get a single ticket by ID
- `POST /api/tickets` - Create a new ticket
- `PUT /api/tickets/{id}` - Update an existing ticket
- `DELETE /api/tickets/{id}` - Delete a ticket

#### Ticketing System Query Parameters

- `page` - Page number (default: 0)
- `size` - Page size (default: 10)
- `status` - Filter by ticket status
- `priority` - Filter by ticket priority
- `assignee` - Filter by assignee
- `dueDate` - Filter by due date

## 🎯 Key Features

### Task Manager

- ✅ Personal task management
- 📅 Calendar integration
- 🏷️ Task categorization
- ⚡ Priority levels
- 📱 Mobile-responsive design

### Ticketing System

- 🎫 Advanced ticket management
- 📊 Data grid with sorting and filtering
- 📈 Priority and status tracking
- 🔄 Pagination support
- 📋 Comprehensive API documentation

## 🏗️ Development

### Backend Development

Both backends use similar Spring Boot configurations:

- Auto-configuration for rapid development
- H2 databases for easy testing
- Comprehensive error handling
- Input validation with meaningful error messages

### Frontend Development

Both frontends share common patterns:

- Component-based architecture
- Custom hooks for data management
- Material-UI for consistent design
- Responsive layouts
- Error handling with user-friendly messages

## 📖 Individual Documentation

For detailed information about each application, refer to their individual README files:

- [Task Manager Backend](./task-manager/README.md)
- [Task Manager Frontend](./task-manager-ui/README.md)
- [Ticketing System Backend](./ticketing-system/README.md)
- [Ticketing System Frontend](./ticketing-system-ui/README.md)

## 🔧 Build and Deployment

### Backend Applications

```bash
# Build
mvn clean install

# Run tests
mvn test

# Package
mvn package
```

### Frontend Applications

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is part of a technical examination and is for educational purposes.
