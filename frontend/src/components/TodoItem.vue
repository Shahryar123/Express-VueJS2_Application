<template>
  <div class="todo-item" :class="{ completed: todo.completed }">
    <div class="todo-content">
      <div class="todo-header">
        <h3>{{ todo.title }}</h3>
        <div class="todo-actions">
          <button @click="toggleComplete" :disabled="loading" class="toggle-btn">
            {{ todo.completed ? 'Mark Incomplete' : 'Mark Complete' }}
          </button>
          <button @click="editTodo" :disabled="loading" class="edit-btn">
            Edit
          </button>
          <button @click="deleteTodo" :disabled="loading" class="delete-btn">
            Delete
          </button>
        </div>
      </div>
      
      <p v-if="todo.description" class="todo-description">
        {{ todo.description }}
      </p>
      
      <div class="todo-meta">
        <small>Created: {{ formatDate(todo.createdAt) }}</small>
        <small v-if="todo.updatedAt !== todo.createdAt">
          Updated: {{ formatDate(todo.updatedAt) }}
        </small>
      </div>
    </div>
    
    <div v-if="loading" class="loading">Processing...</div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue';
import { Todo } from '../types/Todo';

export default Vue.extend({
  name: 'TodoItem',
  props: {
    todo: {
      type: Object as () => Todo,
      required: true
    },
    loading: {
      type: Boolean,
      default: false
    }
  },
  methods: {
    toggleComplete() {
      this.$emit('toggle-complete', this.todo.id);
    },

    editTodo() {
      this.$emit('edit', this.todo);
    },

    deleteTodo() {
      if (confirm(`Are you sure you want to delete "${this.todo.title}"?`)) {
        this.$emit('delete', this.todo.id);
      }
    },

    formatDate(dateString: Date | string): string {
      const date = new Date(dateString);
      return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
    }
  }
});
</script>

<style scoped>
.todo-item {
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 10px;
  transition: all 0.3s ease;
  position: relative;
}

.todo-item:hover {
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.todo-item.completed {
  opacity: 0.7;
  background-color: #f0f8f0;
}

.todo-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 10px;
}

.todo-content h3 {
  margin: 0;
  color: #333;
  flex: 1;
}

.todo-item.completed h3 {
  text-decoration: line-through;
  color: #666;
}

.todo-description {
  margin: 10px 0;
  color: #666;
  line-height: 1.4;
}

.todo-item.completed .todo-description {
  text-decoration: line-through;
}

.todo-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.todo-actions button {
  padding: 6px 12px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
  transition: background-color 0.3s;
}

.toggle-btn {
  background-color: #2196F3;
  color: white;
}

.toggle-btn:hover:not(:disabled) {
  background-color: #1976D2;
}

.edit-btn {
  background-color: #FF9800;
  color: white;
}

.edit-btn:hover:not(:disabled) {
  background-color: #F57C00;
}

.delete-btn {
  background-color: #f44336;
  color: white;
}

.delete-btn:hover:not(:disabled) {
  background-color: #d32f2f;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.todo-meta {
  display: flex;
  gap: 20px;
  margin-top: 10px;
  color: #999;
  font-size: 12px;
}

.loading {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  font-weight: bold;
  color: #666;
}

@media (max-width: 768px) {
  .todo-header {
    flex-direction: column;
    align-items: stretch;
  }
  
  .todo-actions {
    margin-top: 10px;
    justify-content: space-between;
  }
  
  .todo-actions button {
    flex: 1;
    min-width: 0;
  }
}
</style>