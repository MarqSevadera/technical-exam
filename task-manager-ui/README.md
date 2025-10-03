
# Task Manager UI

A modern, responsive personal task manager built with React (JavaScript), Material-UI, and a Spring Boot backend. Features a calendar view with task categorization, priority management, and a clean minimalistic design. Supports Replit hosting.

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
- **Error Handling**: User-friendly error messages and notifications
- **JavaScript**: Fully converted from TypeScript for easier deployment


## Getting Started

### Prerequisites

- Node.js 20+ (for frontend)
- Java 17+ and Maven (for backend)


### Installation & Running Locally

1. **Clone the repository**
2. **Install frontend dependencies:**
	```bash
	npm install
	```
3. **Start the backend:**
	```bash
	cd ptm-backend
	mvn spring-boot:run
	```
	The backend will run on `http://localhost:8080`.
4. **Start the frontend:**
	```bash
	npm run dev
	```
	The frontend will run on `http://localhost:3000`.

### Hosting on Replit

1. Upload the project to Replit.
2. In `vite.config.js`, ensure:
	```js
	server: {
	  host: '0.0.0.0',
	  port: 3000,
	  proxy: {
		 '/api': 'http://localhost:8080',
	  },
	}
	```
3. In `ptm-backend/src/main/resources/application.properties`:
	```
	server.port=8080
	server.address=0.0.0.0
	```
4. Create a `.replit` file in the root:
	```
	run = "cd src && npm install && npm run start"
	```
	(Or use a Bash script to run both frontend and backend if needed.)
5. Open the webview on port 3000.


## Project Structure

```
task-manager-ui/
├── ptm-backend/           # Spring Boot backend
├── src/                   # React frontend (JavaScript)
│   ├── components/
│   ├── hooks/
│   ├── utils/
│   └── ...
├── index.html
├── package.json
├── vite.config.js
└── ...
```


## Technologies Used

- **React 18** - UI library
- **JavaScript** - Main language
- **Vite** - Build tool and development server
- **Material-UI** - UI components and theming
- **Spring Boot** - Java backend
- **ESLint** - Code linting
- **CSS3** - Styling


## Available Scripts

- `npm run dev` - Start frontend development server
- `npm run build` - Build frontend for production
- `npm run preview` - Preview frontend production build
- `npm run lint` - Run ESLint
- `mvn spring-boot:run` (in `ptm-backend/`) - Start backend server