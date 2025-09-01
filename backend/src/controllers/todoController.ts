// src/controllers/TodoController.ts
import { Request, Response } from 'express';
import { Todo, CreateTodoDto, UpdateTodoDto } from '../models/todo';

// Simple in-memory storage for this example
let todos: Todo[] = [];
let nextId = 1;

export class TodoController {
  // Get all todos
  static getAllTodos(req: Request, res: Response): void {
    res.json({
      success: true,
      data: todos
    });
  }

  // Get single todo by ID
  static getTodoById(req: Request, res: Response): void {
    const { id } = req.params;
    const todo = todos.find(t => t.id === id);
    
    if (!todo) {
      res.status(404).json({
        success: false,
        message: 'Todo not found'
      });
      return;
    }

    res.json({
      success: true,
      data: todo
    });
  }

  // Create new todo
  static createTodo(req: Request, res: Response): void {
    const todoData: CreateTodoDto = req.body;

    if (!todoData.title || todoData.title.trim() === '') {
      res.status(400).json({
        success: false,
        message: 'Title is required'
      });
      return;
    }

    const newTodo: Todo = {
      id: nextId.toString(),
      title: todoData.title.trim(),
      description: todoData.description?.trim() || '',
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    todos.push(newTodo);
    nextId++;

    res.status(201).json({
      success: true,
      data: newTodo,
      message: 'Todo created successfully'
    });
  }

  // Update todo
  static updateTodo(req: Request, res: Response): void {
    const { id } = req.params;
    const updateData: UpdateTodoDto = req.body;
    
    const todoIndex = todos.findIndex(t => t.id === id);
    
    if (todoIndex === -1) {
      res.status(404).json({
        success: false,
        message: 'Todo not found'
      });
      return;
    }

    const todo = todos[todoIndex];
    
    // Update fields if provided
    if (updateData.title !== undefined) {
      if (updateData.title.trim() === '') {
        res.status(400).json({
          success: false,
          message: 'Title cannot be empty'
        });
        return;
      }
      todo.title = updateData.title.trim();
    }
    
    if (updateData.description !== undefined) {
      todo.description = updateData.description.trim();
    }
    
    if (updateData.completed !== undefined) {
      todo.completed = updateData.completed;
    }
    
    todo.updatedAt = new Date();
    todos[todoIndex] = todo;

    res.json({
      success: true,
      data: todo,
      message: 'Todo updated successfully'
    });
  }

  // Delete todo
  static deleteTodo(req: Request, res: Response): void {
    const { id } = req.params;
    const todoIndex = todos.findIndex(t => t.id === id);
    
    if (todoIndex === -1) {
      res.status(404).json({
        success: false,
        message: 'Todo not found'
      });
      return;
    }

    todos.splice(todoIndex, 1);

    res.json({
      success: true,
      message: 'Todo deleted successfully'
    });
  }
}