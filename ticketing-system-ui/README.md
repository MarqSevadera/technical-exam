# Ticketing System UI

A modern, responsive ticketing system built with React (JavaScript), Material-UI, and a Spring Boot backend. Features a calendar view with ticket categorization, priority management, data grid for ticket listing, and a clean minimalistic design.

## Features

### 🗓️ Calendar View

- Interactive calendar displaying tickets as events
- Tickets grouped by categories (Work, Personal, Health, Finance, Education, Other)
- Visual indicators for ticket priorities and completion status
- Click on dates to create new tickets or view existing ones

### 📝 Ticket Management

- Create, edit, and delete tickets
- Set due dates and times with date/time picker
- Categorize tickets with color-coded chips
- Set priority levels (1-5)
- Mark tickets as complete/incomplete

### 🎨 Material-UI Design

- Clean, minimalistic interface
- Responsive design that works on desktop and mobile
- Material Design components and theming
- Color-coded categories and priorities using chips
- Smooth animations and transitions

### 🔧 Technical Features

- **API Integration**: Robust API utility with retry logic and error handling
- **Data Grid**: Advanced data grid component for ticket listing and management
- **Pagination Support**: Handles large ticket datasets efficiently
- **Filter Bar**: Advanced filtering capabilities by status, priority, and assignee
- **Error Handling**: User-friendly error messages and notifications with snackbar alerts
- **Confirmation Dialogs**: Safe deletion with confirmation prompts
- **JavaScript**: Built with modern JavaScript and React hooks

## Getting Started

### Prerequisites

- Node.js 20+

### Installation & Running

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```
   The application will run on `http://localhost:3000`.

> **Note:** This frontend requires the ticketing-system backend to be running on `http://localhost:8080` for full functionality.

## Project Structure

```
ticketing-system-ui/
├── src/                   # Source files (JavaScript)
│   ├── components/        # React components
│   │   ├── TicketManager.jsx      # Main ticket management component
│   │   ├── TicketForm.jsx         # Ticket creation/editing form
│   │   ├── TicketFormDialog.jsx   # Modal dialog for ticket forms
│   │   ├── TicketCalendar.jsx     # Calendar view component
│   │   ├── TicketDataGrid.jsx     # Data grid for ticket listing
│   │   └── ui/                    # UI utility components
│   │       ├── FilterBar.jsx      # Filtering controls
│   │       ├── ConfirmDialog.jsx  # Confirmation dialogs
│   │       ├── Loading.jsx        # Loading spinner
│   │       ├── NoTicketsPlaceholder.jsx
│   │       └── SnackbarAlert.jsx  # Toast notifications
│   ├── hooks/             # Custom React hooks
│   │   ├── useTickets.js  # Ticket data management hook
│   │   └── useTasks.js    # Task-related functionality
│   └── utils/             # Utility functions
│       ├── api.js         # API communication utilities
│       ├── theme.js       # Material-UI theme configuration
│       └── priorityColors.js # Priority color mappings
├── index.html
├── package.json
├── vite.config.js
└── eslint.config.js
```

## Technologies Used

- **React 18** - UI library
- **JavaScript** - Main language
- **Vite** - Build tool and development server
- **Material-UI** - UI components and theming
- **ESLint** - Code linting
- **CSS3** - Styling

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
