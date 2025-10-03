# Task Manager UI (Frontend)

A modern, responsive personal task manager frontend built with React (JavaScript) and Material-UI. Features a calendar view with task categorization, priority management, and a clean minimalistic design with enhanced UI components and snackbar notifications.

## Features

### 🗓️ Calendar View

- Interactive calendar displaying tasks as events
- Tasks grouped by categories (Work, Personal, Health, Finance, Education, Other)
- Visual indicators for task priorities and completion status
- Click on dates to create new tasks or view existing ones

### 📝 Task Management

- Create, edit, and delete tasks
- Set due dates and times with date/time picker
- Categorize tasks with color-coded chips
- Set priority levels (1-5)
- Mark tasks as complete/incomplete
- Rich task descriptions

### 🎨 Material-UI Design

- Clean, minimalistic interface
- Responsive design that works on desktop and mobile
- Material Design components and theming
- Color-coded categories and priorities using chips
- Smooth animations and transitions

### 🔧 Technical Features

- **API Integration**: Robust API utility with retry logic and error handling
- **Rate Limiting**: Handles API rate limits with exponential backoff
- **Pagination Support**: Handles large task datasets efficiently
- **Real-time Feedback**: Snackbar notifications for success/error messages
- **Error Handling**: User-friendly error messages and notifications
- **Optimized Dependencies**: Cleaned up unused packages for better performance
- **Modular Components**: Well-structured component architecture
- **JavaScript**: Fully converted from TypeScript for easier deployment

## Getting Started

### Prerequisites

- Node.js 18+ (recommended: Node.js 20+)
- npm or yarn package manager

### Installation & Running Frontend Only

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   cd task-manager-ui
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the development server:**

   ```bash
   npm run dev
   ```

   The application will run on `http://localhost:5173` (Vite default port).

### Backend Configuration

The frontend is configured to connect to a backend API at `http://localhost:8080/api`. If you need to change this:

1. **Update the API base URL** in `src/utils/api.js`:

   ```javascript
   const API_BASE_URL = "your-backend-url/api";
   ```

2. **Or use environment variables** by creating a `.env` file:
   ```env
   VITE_API_BASE_URL=http://localhost:8080/api
   ```

### Building for Production

1. **Build the application:**
   ```bash
   npm run build
   ```
2. **Preview the production build:**
   ```bash
   npm run preview
   ```

### Deployment Options

The built application can be deployed to any static hosting service:

- **Vercel**: `npm i -g vercel && vercel`
- **Netlify**: Drag and drop the `dist` folder or use Netlify CLI
- **GitHub Pages**: Use GitHub Actions or manually upload `dist` folder
- **Firebase Hosting**: `firebase deploy`

## Project Structure

```
task-manager-ui/
├── src/                     # React frontend source code
│   ├── components/         # React components
│   │   ├── ui/            # Reusable UI components
│   │   ├── TaskManager.jsx # Main task manager component
│   │   ├── TaskTable.jsx   # Task table component
│   │   ├── TaskForm.jsx    # Task form component
│   │   └── ...
│   ├── hooks/             # Custom React hooks
│   │   └── useTasks.js    # Task-related hooks
│   ├── utils/             # Utility functions
│   │   ├── api.js         # API integration
│   │   └── theme.js       # Material-UI theme
│   └── main.jsx           # Application entry point
├── public/                # Static assets
├── index.html            # HTML template
├── package.json          # Dependencies and scripts
├── vite.config.js        # Vite configuration
└── README.md            # This file
```

## Technologies Used

### Core

- **React 18** - Modern UI library with hooks
- **JavaScript (ES6+)** - Main programming language
- **Vite** - Fast build tool and development server

### UI & Styling

- **Material-UI (MUI) v5** - UI components and theming system
- **@mui/icons-material** - Material Design icons
- **@emotion/react & @emotion/styled** - CSS-in-JS styling

### State Management & Data

- **@tanstack/react-query** - Server state management
- **react-hook-form** - Form state management
- **axios** - HTTP client for API requests

### Additional Libraries

- **react-big-calendar** - Calendar component
- **date-fns** - Date utility library
- **ESLint** - Code linting and formatting

## Available Scripts

- `npm run dev` - Start development server (http://localhost:5173)
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint code analysis

## Development

### Code Structure

- **Components**: Modular React components with proper separation of concerns
- **Hooks**: Custom hooks for API integration and state management
- **Utils**: Utility functions for API calls and theme configuration
- **UI Components**: Reusable UI components with consistent styling

### Key Features Implemented

- ✅ Real-time task CRUD operations
- ✅ Interactive calendar view
- ✅ Advanced filtering and sorting
- ✅ Priority-based color coding
- ✅ Snackbar notifications for user feedback
- ✅ Clean, optimized dependency tree
