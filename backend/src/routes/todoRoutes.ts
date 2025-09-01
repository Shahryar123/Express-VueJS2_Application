// src/routes/todoRoutes.ts
import { Router } from 'express';
import { TodoController } from '../controllers/todoController';

const router = Router();

// GET /api/todos - Get all todos
router.get('/', TodoController.getAllTodos);

// GET /api/todos/:id - Get single todo
router.get('/:id', TodoController.getTodoById);

// POST /api/todos - Create new todo
router.post('/', TodoController.createTodo);

// PUT /api/todos/:id - Update todo
router.put('/:id', TodoController.updateTodo);

// DELETE /api/todos/:id - Delete todo
router.delete('/:id', TodoController.deleteTodo);

export default router;