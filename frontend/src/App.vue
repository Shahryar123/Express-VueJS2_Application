<template>
  <div id="app">
    <header class="app-header">
      <h1>Vue.js Todo App</h1>
      <div class="server-status">
        <span :class="{ online: serverOnline, offline: !serverOnline }">
          {{ serverOnline ? '🟢 Server Online' : '🔴 Server Offline' }}
        </span>
      </div>
    </header>

    <main class="app-main">
      <div class="container">
        <!-- Todo Form -->
        <TodoForm
          :todo="editingTodo"
          @submit="handleTodoSubmit"
          @cancel="handleFormCancel"
          ref="todoForm"
        />

        <!-- Todo List -->
        <TodoList
          :todos="todos"
          :loading="loading"
          :loading-items="loadingItems"
          @toggle-complete="handleToggleComplete"
          @edit="handleEditTodo"
          @delete="handleDeleteTodo"
        />

        <!-- Error Message -->
        <div v-if="error" class="error-message">
          <p>{{ error }}</p>
          <button @click="clearError">Dismiss</button>
        </div>

        <!-- Success Message -->
        <div v-if="successMessage" class="success-message">
          <p>{{ successMessage }}</p>
          <button @click="clearSuccess">Dismiss</button>
        </div>
      </div>
    </main>
  </div>
</template>

<script lang="ts">
import Vue from 'vue';
import { Todo, CreateTodoDto, UpdateTodoDto } from './types/Todo';
import { TodoService } from './services/api';
import TodoForm from './components/TodoForm.vue';
import TodoList from './components/TodoList.vue';

export default Vue.extend({
  name: 'App',
  components: {
    TodoForm,
    TodoList
  },
  data() {
    return {
      todos: [] as Todo[],
      editingTodo: null as Todo | null,
      loading: false,
      loadingItems: [] as string[],
      error: '',
      successMessage: '',
      serverOnline: false
    };
  },
  async mounted() {
    await this.checkServerHealth();
    if (this.serverOnline) {
      await this.loadTodos();
    }
  },
  methods: {
    async checkServerHealth() {
      try {
        this.serverOnline = await TodoService.healthCheck();
      } catch (error) {
        this.serverOnline = false;
        this.setError('Cannot connect to server. Please make sure the backend is running.');
      }
    },

    async loadTodos() {
      this.loading = true;
      this.clearMessages();

      try {
        this.todos = await TodoService.getAllTodos();
      } catch (error) {
        this.setError('Failed to load todos. Please try again.');
        console.error('Load todos error:', error);
      } finally {
        this.loading = false;
      }
    },

    async handleTodoSubmit(data: CreateTodoDto | { id: string; data: UpdateTodoDto }) {
      const form = this.$refs.todoForm as any;
      form.setLoading(true);
      this.clearMessages();

      try {
        if ('id' in data) {
          // Update existing todo
          await this.updateTodo(data.id, data.data);
        } else {
          // Create new todo
          await this.createTodo(data);
        }
        form.resetForm();
        this.editingTodo = null;
      } catch (error) {
        form.setError('Failed to save todo. Please try again.');
        console.error('Submit todo error:', error);
      } finally {
        form.setLoading(false);
      }
    },

    async createTodo(todoData: CreateTodoDto) {
      const newTodo = await TodoService.createTodo(todoData);
      this.todos.unshift(newTodo);
      this.setSuccess('Todo created successfully!');
    },

    async updateTodo(id: string, updateData: UpdateTodoDto) {
      const updatedTodo = await TodoService.updateTodo(id, updateData);
      const index = this.todos.findIndex(todo => todo.id === id);
      if (index !== -1) {
        Vue.set(this.todos, index, updatedTodo);
        this.setSuccess('Todo updated successfully!');
      }
    },

    async handleToggleComplete(id: string) {
      const todo = this.todos.find(t => t.id === id);
      if (!todo) return;

      this.addLoadingItem(id);
      this.clearMessages();

      try {
        const updateData: UpdateTodoDto = {
          completed: !todo.completed
        };
        await this.updateTodo(id, updateData);
      } catch (error) {
        this.setError('Failed to update todo status.');
        console.error('Toggle complete error:', error);
      } finally {
        this.removeLoadingItem(id);
      }
    },

    handleEditTodo(todo: Todo) {
      this.editingTodo = { ...todo };
    },

    async handleDeleteTodo(id: string) {
      this.addLoadingItem(id);
      this.clearMessages();

      try {
        await TodoService.deleteTodo(id);
        this.todos = this.todos.filter(todo => todo.id !== id);
        this.setSuccess('Todo deleted successfully!');
        
        // Cancel edit if we're editing the deleted todo
        if (this.editingTodo && this.editingTodo.id === id) {
          this.handleFormCancel();
        }
      } catch (error) {
        this.setError('Failed to delete todo.');
        console.error('Delete todo error:', error);
      } finally {
        this.removeLoadingItem(id);
      }
    },

    handleFormCancel() {
      this.editingTodo = null;
    },

    addLoadingItem(id: string) {
      if (!this.loadingItems.includes(id)) {
        this.loadingItems.push(id);
      }
    },

    removeLoadingItem(id: string) {
      const index = this.loadingItems.indexOf(id);
      if (index > -1) {
        this.loadingItems.splice(index, 1);
      }
    },

    setError(message: string) {
      this.error = message;
      this.successMessage = '';
    },

    setSuccess(message: string) {
      this.successMessage = message;
      this.error = '';
      // Auto-clear success message after 3 seconds
      setTimeout(() => {
        this.successMessage = '';
      }, 3000);
    },

    clearError() {
      this.error = '';
    },

    clearSuccess() {
      this.successMessage = '';
    },

    clearMessages() {
      this.error = '';
      this.successMessage = '';
    }
  }
});
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  line-height: 1.6;
  color: #333;
  background-color: #f5f5f5;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-header {
  background: linear-gradient(135deg, #4CAF50, #45a049);
  color: white;
  padding: 20px 0;
  text-align: center;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.app-header h1 {
  font-size: 2.5em;
  margin-bottom: 10px;
}

.server-status {
  font-size: 14px;
}

.server-status .online {
  color: #c8e6c9;
}

.server-status .offline {
  color: #ffcdd2;
}

.app-main {
  flex: 1;
  padding: 20px 0;
}

.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 0 20px;
}

.error-message,
.success-message {
  position: fixed;
  top: 20px;
  right: 20px;
  padding: 15px 20px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  z-index: 1000;
  display: flex;
  align-items: center;
  gap: 15px;
  max-width: 400px;
}

.error-message {
  background: #ffebee;
  border-left: 4px solid #f44336;
  color: #c62828;
}

.success-message {
  background: #e8f5e8;
  border-left: 4px solid #4CAF50;
  color: #2e7d32;
}

.error-message button,
.success-message button {
  background: none;
  border: none;
  color: inherit;
  cursor: pointer;
  font-weight: bold;
  padding: 5px 10px;
  border-radius: 4px;
  transition: background-color 0.3s;
}

.error-message button:hover {
  background: rgba(244, 67, 54, 0.1);
}

.success-message button:hover {
  background: rgba(76, 175, 80, 0.1);
}

@media (max-width: 768px) {
  .container {
    padding: 0 15px;
  }
  
  .app-header h1 {
    font-size: 2em;
  }
  
  .error-message,
  .success-message {
    position: relative;
    top: auto;
    right: auto;
    margin-bottom: 20px;
  }
}
</style>