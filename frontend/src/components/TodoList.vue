<template>
  <div class="todo-list">
    <div class="list-header">
      <h2>My Todos</h2>
      <div class="list-stats">
        <span>Total: {{ todos.length }}</span>
        <span>Completed: {{ completedCount }}</span>
        <span>Pending: {{ pendingCount }}</span>
      </div>
    </div>

    <div class="list-filters">
      <button 
        v-for="filter in filters" 
        :key="filter.value"
        @click="currentFilter = filter.value"
        :class="{ active: currentFilter === filter.value }"
        class="filter-btn"
      >
        {{ filter.label }} ({{ filter.count }})
      </button>
    </div>

    <div v-if="loading && todos.length === 0" class="loading-message">
      Loading todos...
    </div>

    <div v-else-if="filteredTodos.length === 0" class="empty-message">
      <p v-if="todos.length === 0">No todos yet. Create your first todo above!</p>
      <p v-else>No todos match the current filter.</p>
    </div>

    <div v-else class="todo-items">
      <TodoItem
        v-for="todo in filteredTodos"
        :key="todo.id"
        :todo="todo"
        :loading="loadingItems.includes(todo.id)"
        @toggle-complete="$emit('toggle-complete', $event)"
        @edit="$emit('edit', $event)"
        @delete="$emit('delete', $event)"
      />
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue';
import { Todo } from '../types/Todo';
import TodoItem from './TodoItem.vue';

type FilterType = 'all' | 'pending' | 'completed';

interface FilterOption {
  value: FilterType;
  label: string;
  count: number;
}

export default Vue.extend({
  name: 'TodoList',
  components: {
    TodoItem
  },
  props: {
    todos: {
      type: Array as () => Todo[],
      required: true
    },
    loading: {
      type: Boolean,
      default: false
    },
    loadingItems: {
      type: Array as () => string[],
      default: () => []
    }
  },
  data() {
    return {
      currentFilter: 'all' as FilterType
    };
  },
  computed: {
    completedCount(): number {
      return this.todos.filter(todo => todo.completed).length;
    },

    pendingCount(): number {
      return this.todos.filter(todo => !todo.completed).length;
    },

    filteredTodos(): Todo[] {
      switch (this.currentFilter) {
        case 'completed':
          return this.todos.filter(todo => todo.completed);
        case 'pending':
          return this.todos.filter(todo => !todo.completed);
        default:
          return this.todos;
      }
    },

    filters(): FilterOption[] {
      return [
        {
          value: 'all',
          label: 'All',
          count: this.todos.length
        },
        {
          value: 'pending',
          label: 'Pending',
          count: this.pendingCount
        },
        {
          value: 'completed',
          label: 'Completed',
          count: this.completedCount
        }
      ];
    }
  }
});
</script>

<style scoped>
.todo-list {
  margin-top: 20px;
}

.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid #eee;
}

.list-header h2 {
  margin: 0;
  color: #333;
}

.list-stats {
  display: flex;
  gap: 15px;
  font-size: 14px;
  color: #666;
}

.list-stats span {
  background: #f0f0f0;
  padding: 4px 8px;
  border-radius: 12px;
}

.list-filters {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.filter-btn {
  padding: 8px 16px;
  border: 2px solid #ddd;
  background: white;
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 14px;
}

.filter-btn:hover {
  border-color: #4CAF50;
}

.filter-btn.active {
  background: #4CAF50;
  color: white;
  border-color: #4CAF50;
}

.loading-message,
.empty-message {
  text-align: center;
  padding: 40px 20px;
  color: #666;
  font-style: italic;
}

.empty-message p {
  margin: 0;
  font-size: 16px;
}

.todo-items {
  display: flex;
  flex-direction: column;
}

@media (max-width: 768px) {
  .list-header {
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
  }
  
  .list-stats {
    justify-content: space-between;
  }
  
  .filter-btn {
    flex: 1;
    text-align: center;
  }
}
</style>