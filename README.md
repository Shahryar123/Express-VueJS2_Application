# Vue.js 2 + TypeScript Express Todo App

A full-stack Todo application built with Vue.js 2 (TypeScript) frontend and Express.js (TypeScript) backend.

## Features

- ✅ Create, read, update, delete todos
- ✅ Mark todos as complete/incomplete
- ✅ Filter todos (All, Pending, Completed)
- ✅ Real-time server status indicator
- ✅ Responsive design
- ✅ TypeScript support on both frontend and backend
- ✅ Error handling and loading states

## Project Structure

```
vue-express-todo-app/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   └── TodoController.ts
│   │   ├── models/
│   │   │   └── Todo.ts
│   │   ├── routes/
│   │   │   └── todoRoutes.ts
│   │   └── app.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── nodemon.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TodoForm.vue
│   │   │   ├── TodoItem.vue
│   │   │   └── TodoList.vue
│   │   ├── services/
│   │   │   └── api.ts
│   │   ├── types/
│   │   │   └── Todo.ts
│   │   ├── App.vue
│   │   ├── main.ts
│   │   └── shims-vue.d.ts
│   ├── public/
│   │   └── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── vue.config.js
└── README.md
```

## Prerequisites

- Node.js (version 14 or higher)
- npm (comes with Node.js)

## Installation & Setup

### Step 1: Clone or Download Project Files

Create the project structure as shown above and copy all the provided code files.

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 3: Install Frontend Dependencies  

```bash
cd ../frontend
npm install
```

If you encounter any issues with dependencies, you can install them manually:

```bash
# Backend dependencies
cd backend
npm install express cors
npm install -D @types/express @types/cors @types/node typescript ts-node nodemon

# Frontend dependencies  
cd ../frontend
npm install vue@^2.6.14 axios
npm install -D @vue/cli-service @vue/cli-plugin-typescript vue-template-compiler typescript
```

## Running the Application

### Step 1: Start the Backend Server

```bash
cd backend
npm run dev
```

The backend server will start on `http://localhost:3001`

You should see:
```
🚀 Server is running on port 3001
📍 Health check: http://localhost:3001/api/health
```

### Step 2: Start the Frontend Development Server

Open a new terminal and run:

```bash
cd frontend  
npm run serve
```

The frontend will start on `http://localhost:8080`

You should see:
```
App running at:
- Local:   http://localhost:8080/
- Network: http://192.168.x.x:8080/
```

### Step 3: Access the Application

Open your browser and go to `http://localhost:8080`

You should see:
- A green "Server Online" indicator
- A form to create new todos
- An empty todo list initially

## API Endpoints

The backend provides the following REST API endpoints:

- `GET /api/health` - Health check
- `GET /api/todos` - Get all todos
- `GET /api/todos/:id` - Get todo by ID
- `POST /api/todos` - Create new todo
- `PUT /api/todos/:id` - Update todo
- `DELETE /api/todos/:id` - Delete todo

## Usage

1. **Create a Todo**: Fill in the title (required) and description (optional) in the form and click "Create"

2. **Edit a Todo**: Click the "Edit" button on any todo item. The form will populate with the todo data

3. **Mark as Complete**: Click "Mark Complete" to toggle the completion status

4. **Delete a Todo**: Click "Delete" and confirm the deletion

5. **Filter Todos**: Use the filter buttons to show All, Pending, or Completed todos

## Troubleshooting

### Backend Issues

**Server won't start:**
- Make sure port 3001 is not in use by another application
- Check that all dependencies are installed: `npm install`
- Verify TypeScript is working: `npx tsc --version`

**CORS errors:**
- Make sure the frontend is running on `http://localhost:8080`
- Check that the CORS configuration in `app.ts` matches your frontend URL

### Frontend Issues

**Application won't load:**
- Ensure the backend is running first
- Check browser console for JavaScript errors
- Verify all dependencies are installed: `npm install`

**Server Offline indicator:**
- Make sure backend is running on port 3001
- Check network connectivity
- Verify API endpoints are accessible at `http://localhost:3001/api/health`

**TypeScript errors:**
- Make sure `vue-template-compiler` version matches your Vue version
- Clear node_modules and reinstall: `rm -rf node_modules package-lock.json && npm install`

**Build errors:**
- Check that all TypeScript files are properly configured
- Ensure `shims-vue.d.ts` file exists in src folder

### Common Issues

**Port already in use:**
```bash
# For backend (port 3001)
lsof -ti:3001 | xargs kill -9

# For frontend (port 8080)  
lsof -ti:8080 | xargs kill -9
```

**Node modules issues:**
```bash
# Clean install for both backend and frontend
cd backend && rm -rf node_modules package-lock.json && npm install
cd ../frontend && rm -rf node_modules package-lock.json && npm install
```

## Development Tips

### Adding New Features

1. **Backend**: Add new routes in `routes/`, controllers in `controllers/`, and update models in `models/`
2. **Frontend**: Create new components in `components/`, add services in `services/`, and update types in `types/`

### Code Structure

- Keep components small and focused
- Use TypeScript interfaces for type safety
- Handle errors gracefully with try-catch blocks
- Use Vue's reactivity system effectively

### Best Practices

- Always validate input data on the backend
- Use proper HTTP status codes
- Implement loading states for better UX
- Add proper error handling and user feedback

## Scripts Reference

### Backend Scripts
```bash
npm run dev      # Start development server with nodemon
npm run build    # Compile TypeScript to JavaScript
npm start        # Run compiled JavaScript (production)
```

### Frontend Scripts
```bash
npm run serve    # Start development server
npm run build    # Build for production
npm run dev      # Alias for serve
```

## Technology Stack

**Backend:**
- Node.js
- Express.js
- TypeScript
- CORS middleware
- Nodemon (development)

**Frontend:**
- Vue.js 2
- TypeScript
- Axios (HTTP client)
- Vue CLI

## File Structure Details

### Backend Key Files

- `src/app.ts` - Main application entry point
- `src/controllers/TodoController.ts` - Business logic for todo operations
- `src/routes/todoRoutes.ts` - API route definitions
- `src/models/Todo.ts` - TypeScript interfaces and types
- `tsconfig.json` - TypeScript configuration
- `nodemon.json` - Development server configuration

### Frontend Key Files

- `src/main.ts` - Vue application entry point
- `src/App.vue` - Root component
- `src/components/` - Reusable Vue components
- `src/services/api.ts` - API communication service
- `src/types/Todo.ts` - TypeScript interfaces
- `vue.config.js` - Vue CLI configuration
- `tsconfig.json` - TypeScript configuration

## Next Steps

To extend this application, you might consider:

1. **Add User Authentication**: Implement login/register functionality
2. **Database Integration**: Replace in-memory storage with MongoDB, PostgreSQL, etc.
3. **Advanced Features**: Due dates, categories, priorities, file attachments
4. **Testing**: Add unit tests with Jest/Vue Test Utils
5. **Deployment**: Deploy to platforms like Vercel, Netlify, or Heroku
6. **State Management**: Add Vuex for complex state management
7. **Progressive Web App**: Add service workers and offline support

## Support

If you encounter any issues:

1. Check the browser console for frontend errors
2. Check the terminal/console for backend errors
3. Verify all dependencies are installed correctly
4. Make sure both servers are running
5. Check network connectivity between frontend and backend

## License

This project is for educational purposes. Feel free to use it as a starting point for your own applications.