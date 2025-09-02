<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'

const users = ref([])
const searchQuery = ref('')
const isLoading = ref(true)
const error = ref(null)
const router = useRouter()


const filteredUsers = computed(() => {
  if (!searchQuery.value.trim()) return users.value
  return users.value.filter(user =>
    user.name.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})


const currentPage = ref(1)
const usersPerPage = 5
const indexOfLastUser = computed(() => currentPage.value * usersPerPage)
const indexOfFirstUser = computed(() => indexOfLastUser.value - usersPerPage)
const currentUsers = computed(() => filteredUsers.value.slice(indexOfFirstUser.value, indexOfLastUser.value))
const totalPages = computed(() => Math.ceil(filteredUsers.value.length / usersPerPage))
const paginate = (pageNumber) => currentPage.value = pageNumber


const loadData = async () => {
  isLoading.value = true
  error.value = null
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users')
    if (!response.ok) throw new Error('Ошибка загрузки')
    users.value = await response.json()
  } catch (err) {
    error.value = err.message
  } finally {
    isLoading.value = false
  }
}

const goToUser = (id) => router.push(`/users/${id}`)
onMounted(loadData)
</script>

<template>
  <div class="container">
    <h1>Список пользователей</h1>

    <input v-model="searchQuery" placeholder="Поиск по имени" class="search" />

    <div v-if="isLoading" class="loading">Загрузка данных...</div>
    <div v-else-if="error" class="error">
      {{ error }}
      <button @click="loadData">Попробовать снова</button>
    </div>

    <div v-else-if="filteredUsers.length > 0" class="users-list">
      <div v-for="user in currentUsers" :key="user.id" class="user-card" @click="goToUser(user.id)">
        <h2>{{ user.name }}</h2>
        <p><strong>Email:</strong> {{ user.email }}</p>
        <p><strong>City:</strong> {{ user.address.city }}</p>
      </div>

      <div v-if="totalPages > 1" class="pagination">
        <button v-for="page in totalPages" :key="page" @click="paginate(page)"
          :class="{ active: currentPage === page }">
          {{ page }}
        </button>
      </div>
    </div>

    <div v-else class="no-users">Пользователи не найдены</div>

    <router-link to="/todos" class="todo-link">Перейти к задачам →</router-link>
  </div>
</template>

<style scoped>
.container {
  max-width: 700px;
  margin: 0 auto;
  padding: 20px;
  background: #FCFCFC;
  border-radius: 12px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.05);
  font-family: "Inter", sans-serif;
}


.search {
  width: 100%;
  padding: 12px 16px;
  margin-bottom: 20px;
  font-size: 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-sizing: border-box;
  outline: none;
  transition: all 0.2s ease;
}

.search:focus {
  border-color: #5D8BF4;
  box-shadow: 0 1px 6px rgba(93, 139, 244, 0.1);
}


.users-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.user-card {
  background: #F8F9FA;
  padding: 16px 20px;
  border-radius: 10px;
  border: 1px solid #E0E0E0;
  cursor: pointer;
  transition: all 0.25s ease;
}

.user-card:hover {
  transform: translateY(-2px);
  border-color: #5D8BF420;
  box-shadow: 0 4px 10px rgba(93, 139, 244, 0.1);
}

.user-card h2 {
  font-weight: 600;
  font-size: 20px;
  color: #5D8BF4;
  margin-bottom: 8px;
  transition: color 0.2s;
}

.user-card h2:hover {
  color: #9D7CBF;
}

.user-card p {
  font-size: 14px;
  font-style: italic;
  color: #6C727F;
  margin: 4px 0;
}


.pagination {
  display: flex;
  gap: 10px;
  margin-top: 20px;
  justify-content: center;
}

.pagination button {
  padding: 8px 14px;
  border: 1px solid #ccc;
  background: #f9f9f9;
  color: #2D3135;
  border-radius: 6px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.pagination button:hover {
  background: #e3e3e3;
  border-color: #5D8BF4;
  color: #5D8BF4;
}

.pagination button.active {
  background: #5D8BF4;
  color: #fff;
  border-color: #5D8BF4;
  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.1);
}


.todo-link {
  display: inline-block;
  margin-top: 20px;
  color: #5D8BF4;
  font-weight: 500;
  text-decoration: none;
  transition: all 0.2s ease;
}

.todo-link:hover {
  color: #9D7CBF;
  border-bottom: 1px solid #9D7CBF50;
}


.loading,
.error,
.no-users {
  text-align: center;
  font-style: italic;
  color: #6C727F;
}

.error button {
  margin-top: 10px;
  padding: 6px 12px;
  border: none;
  background: #5D8BF4;
  color: #fff;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
}

.error button:hover {
  background: #4A75D1;
}

.search:focus {
  border-color: #9D7CBF;
  box-shadow: 0 0 8px rgba(157, 124, 191, 0.3);
}
</style>
