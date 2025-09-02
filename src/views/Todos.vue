<script setup>
import { ref, onMounted } from 'vue';

const todos = ref([])
const isLoading = ref(true);

onMounted(async () => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/todos')
    todos.value = await response.json();
  }
  finally {
    isLoading.value = false
  }
})
</script>

<template>
  <div class="container">
    <router-link class="back-link" to="/users">← Назад к пользователям</router-link>
    <h1>Список задач</h1>

    <div v-if="isLoading" class="loading">Загрузка...</div>

    <ul v-else class="todo-list">
      <li v-for="todo in todos.slice(0, 10)" :key="todo.id" class="todo-item" :class="{ completed: todo.completed }">
        <span class="todo-title">{{ todo.title }}</span>
        <span v-if="todo.completed" class="checkmark">✓</span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
:root {
  --bg-main: #FCFCFC;
  --bg-card: #F8F9FA;
  --text-main: #2D3135;
  --text-secondary: #6C727F;
  --accent: #5D8BF4;
  --accent-hover: #4A75D1;
  --accent-active: #3A5EA5;
  --accent-visited: #9D7CBF;
  --muted: #B0B5BD;
  --success: #6B9E6B;
}


.container {
  max-width: 600px;
  margin: 40px auto;
  padding: 24px;
  background: var(--bg-card);
  border-radius: 16px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.04);
  font-family: Inter, sans-serif;
  color: var(--text-main);
}


h1 {
  font-size: 22px;
  font-weight: 600;
  margin-bottom: 20px;
  color: var(--text-main);
}


.back-link {
  display: inline-block;
  margin-bottom: 16px;
  font-size: 14px;
  font-weight: 500;
  color: var(--accent);
  text-decoration: none;
  transition: all 0.2s ease;
}

.back-link:hover {
  color: var(--accent-hover);
  border-bottom: 1px solid rgba(93, 139, 244, 0.2);
}

.back-link:active {
  color: var(--accent-active);
  transform: translateY(1px);
}

.back-link:visited {
  color: var(--accent-visited);
}


.loading {
  font-size: 15px;
  color: var(--text-secondary);
}

.todo-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.todo-item {
  background: var(--bg-main);
  margin-bottom: 10px;
  padding: 12px 16px;
  border-radius: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: background 0.25s ease, transform 0.2s ease;
}

.todo-item:hover {
  background: #F0F2F5;
  transform: translateX(3px);
}

.todo-item.completed .todo-title {
  text-decoration: line-through;
  color: var(--text-secondary);
}


.todo-title {
  font-size: 15px;
  font-weight: 500;
  line-height: 1.4;
}


.checkmark {
  color: var(--success);
  font-size: 18px;
  font-weight: bold;
}
</style>
