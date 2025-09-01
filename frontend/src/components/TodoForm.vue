<template>
  <div class="todo-form">
    <h3>{{ isEditing ? 'Edit Todo' : 'Add New Todo' }}</h3>
    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="title">Title *</label>
        <input
          id="title"
          v-model="form.title"
          type="text"
          required
          placeholder="Enter todo title"
          :disabled="loading"
        >
      </div>
      
      <div class="form-group">
        <label for="description">Description</label>
        <textarea
          id="description"
          v-model="form.description"
          placeholder="Enter todo description (optional)"
          :disabled="loading"
          rows="3"
        ></textarea>
      </div>
      
      <div class="form-actions">
        <button type="submit" :disabled="loading || !form.title.trim()">
          {{ loading ? 'Saving...' : (isEditing ? 'Update' : 'Create') }}
        </button>
        <button type="button" @click="handleCancel" :disabled="loading">
          Cancel
        </button>
      </div>
    </form>
    
    <div v-if="error" class="error">
      {{ error }}
    </div>
  </div>
</template>

<script lang="ts">
import { Component, Vue, Prop, Emit } from 'vue-property-decorator';
import { Todo, CreateTodoDto, UpdateTodoDto } from '../types/Todo';

interface TodoFormData {
  title: string;
  description: string;
}

@Component
export default class TodoForm extends Vue {
  @Prop({ default: null }) todo!: Todo | null;

  form: TodoFormData = {
    title: '',
    description: ''
  };

  loading = false;
  error = '';

  get isEditing(): boolean {
    return this.todo !== null;
  }

  mounted() {
    if (this.todo) {
      this.form.title = this.todo.title;
      this.form.description = this.todo.description || '';
    }
  }

  @Emit('submit')
  handleSubmit() {
    if (!this.form.title.trim()) {
      this.error = 'Title is required';
      return;
    }

    this.error = '';
    
    if (this.isEditing && this.todo) {
      const updateData: UpdateTodoDto = {
        title: this.form.title.trim(),
        description: this.form.description.trim()
      };
      return { id: this.todo.id, data: updateData };
    } else {
      const createData: CreateTodoDto = {
        title: this.form.title.trim(),
        description: this.form.description.trim()
      };
      return createData;
    }
  }

  @Emit('cancel')
  handleCancel() {
    this.resetForm();
    return;
  }

  resetForm() {
    this.form = {
      title: '',
      description: ''
    };
    this.error = '';
  }

  setLoading(loading: boolean) {
    this.loading = loading;
  }

  setError(error: string) {
    this.error = error;
  }
}
</script>

<style scoped>
.todo-form {
  background: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 20px;
}

.form-group {
  margin-bottom: 15px;
}

label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
  color: #333;
}

input, textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
  box-sizing: border-box;
}

input:focus, textarea:focus {
  border-color: #4CAF50;
  outline: none;
}

.form-actions {
  display: flex;
  gap: 10px;
}

button {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  transition: background-color 0.3s;
}

button[type="submit"] {
  background-color: #4CAF50;
  color: white;
}

button[type="submit"]:hover:not(:disabled) {
  background-color: #45a049;
}

button[type="button"] {
  background-color: #f44336;
  color: white;
}

button[type="button"]:hover:not(:disabled) {
  background-color: #da190b;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.error {
  color: #f44336;
  margin-top: 10px;
  padding: 10px;
  background-color: #ffebee;
  border-radius: 4px;
}
</style>