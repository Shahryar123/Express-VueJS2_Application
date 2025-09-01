// src/services/api.ts
import axios, { AxiosResponse } from 'axios';
import { Todo, CreateTodoDto, UpdateTodoDto, ApiResponse } from '../types/Todo';

const API_BASE_URL = 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export class TodoService {
  // Get all todos
  static async getAllTodos(): Promise<Todo[]> {
    try {
      const response: AxiosResponse<ApiResponse<Todo[]>> = await api.get('/todos');
      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching todos:', error);
      throw error;
    }
  }

  // Get single todo by ID
  static async getTodoById(id: string): Promise<Todo | null> {
    try {
      const response: AxiosResponse<ApiResponse<Todo>> = await api.get(`/todos/${id}`);
      return response.data.data || null;
    } catch (error) {
      console.error('Error fetching todo:', error);
      throw error;
    }
  }

  // Create new todo
  static async createTodo(todoData: CreateTodoDto): Promise<Todo> {
    try {
      const response: AxiosResponse<ApiResponse<Todo>> = await api.post('/todos', todoData);
      if (!response.data.data) {
        throw new Error('No data returned from server');
      }
      return response.data.data;
    } catch (error) {
      console.error('Error creating todo:', error);
      throw error;
    }
  }

  // Update todo
  static async updateTodo(id: string, updateData: UpdateTodoDto): Promise<Todo> {
    try {
      const response: AxiosResponse<ApiResponse<Todo>> = await api.put(`/todos/${id}`, updateData);
      if (!response.data.data) {
        throw new Error('No data returned from server');
      }
      return response.data.data;
    } catch (error) {
      console.error('Error updating todo:', error);
      throw error;
    }
  }

  // Delete todo
  static async deleteTodo(id: string): Promise<void> {
    try {
      await api.delete(`/todos/${id}`);
    } catch (error) {
      console.error('Error deleting todo:', error);
      throw error;
    }
  }

  // Health check
  static async healthCheck(): Promise<boolean> {
    try {
      const response = await api.get('/health');
      return response.data.success === true;
    } catch (error) {
      console.error('Health check failed:', error);
      return false;
    }
  }
}