<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const user = ref(null)
const isLoading = ref(true)

onMounted(async () => {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${route.params.id}`)
    user.value = await response.json()
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <div class="container">
    <router-link to="/users" class="back-link">← Назад к списку</router-link>

    <div v-if="isLoading" class="loading">Загрузка...</div>

    <transition name="fade-card" mode="out-in">
      <div v-if="user" class="user-card">
        <h1>{{ user.name }}</h1>
        <p><strong>Email:</strong> {{ user.email }}</p>
        <p><strong>Город:</strong> {{ user.address.city }}</p>
        <p><strong>Компания:</strong> {{ user.company.name }}</p>
      </div>
    </transition>
  </div>
</template>

<style scoped>
.container {
  max-width: 600px;
  margin: 40px auto;
  padding: 20px;
  font-family: "Inter", sans-serif;
}

.back-link {
  display: inline-block;
  margin-bottom: 20px;
  text-decoration: none;
  color: #5D8BF4;
  font-weight: 500;
}

.back-link:hover {
  color: #3A5EA5;
}

.loading {
  text-align: center;
  font-size: 18px;
  color: #6C727F;
}

.user-card {
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 8px rgba(0,0,0,0.05);
  transition: all 0.3s ease;
}

.user-card h1 {
  font-size: 24px;
  margin-bottom: 15px;
  color: #5D8BF4;
}

.user-card p {
  font-size: 16px;
  margin: 8px 0;
  color: #2D3135;
}

.user-card strong {
  color: #3A5EA5;
}

/* Анимация */
.fade-card-enter-active, .fade-card-leave-active {
  transition: opacity 0.4s ease, transform 0.4s ease;
}
.fade-card-enter-from, .fade-card-leave-to {
  opacity: 0;
  transform: translateY(20px);
}
</style>
